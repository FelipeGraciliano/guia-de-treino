<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useAppStore } from '../stores/appStore';
import { useDietStore } from '../stores/dietStore';
import { useCoachStore } from '../stores/coachStore';
import { PLANS } from '../data/plans';
import { ADVANCED_TECHNIQUES_INFO, EXPERIMENT_QUESTIONS, getTechInfo } from '../data/techniques';
import {
  computeDayWorkoutReport,
  computeWeeklySummary,
  dateKeyFromDate
} from '../utils/exerciseHelpers';

const store = useAppStore();
const diet = useDietStore();
const coach = useCoachStore();

const modalMeta = computed(() => {
  switch (store.activeModal) {
    case 'progress':
      return { title: 'Meu Progresso', badge: 'HISTÓRICO & BACKUP' };
    case 'summary':
      return { title: 'Resumo de Séries Semanais', badge: 'VOLUME POR MÚSCULO' };
    case 'compare':
      return { title: 'Comparar Estratégias', badge: 'BIBLIOTECA DE PLANOS' };
    case 'experiment':
      return { title: 'Modo Experimento', badge: 'AVALIAÇÃO DE INTENSIDADE' };
    case 'tech-glossary':
      return { title: 'Glossário de Técnicas Avançadas', badge: 'INTENSIDADE & HIPERTROFIA' };
    case 'tech-detail': {
      const info = getTechInfo(store.activeTechString);
      return { title: info.title, badge: info.badge };
    }
    case 'workout-finish':
      return { title: 'Resumo Pós-Treino', badge: 'SESSÃO DE HOJE' };
    case 'weekly-checkin':
      return { title: 'Check-in Semanal', badge: 'TREINO + DIETA + BALANÇA' };
    default:
      return { title: '', badge: '' };
  }
});

// Bloqueia scroll do body ao abrir
watch(
  () => store.activeModal,
  (val) => {
    if (val) document.body.style.overflow = 'hidden';
    else if (!store.activeMindMap) document.body.style.overflow = '';
  }
);

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && store.activeModal && !store.activeMindMap) {
    store.closeModal();
  }
}
onMounted(() => document.addEventListener('keydown', onKeydown));
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});

// ---- 1. Resumo de Séries Semanais ----
const summaryRows = computed(() => {
  const totals = computeWeeklySummary(store.currentPlan);
  const max = Math.max(...Object.values(totals), 1);
  const order = ['Peito', 'Costas', 'Ombro', 'Bíceps', 'Tríceps', 'Pernas', 'Abdômen'];
  const keys = order
    .filter((k) => totals[k] !== undefined)
    .concat(Object.keys(totals).filter((k) => !order.includes(k)));
  return keys.map((k) => ({
    name: k,
    val: totals[k],
    pct: Math.round((totals[k] / max) * 100),
    color: k === 'Abdômen' ? '#3b82f6' : 'var(--seg)'
  }));
});

// ---- 2. Comparar Estratégias ----
const planKeys = Object.keys(PLANS);
const cmpA = ref(store.currentPlan);
const cmpB = ref(planKeys.find((k) => k !== store.currentPlan) || store.currentPlan);
watch(
  () => store.activeModal,
  (val) => {
    if (val === 'compare') {
      cmpA.value = store.currentPlan;
      cmpB.value = planKeys.find((k) => k !== store.currentPlan) || store.currentPlan;
    }
  }
);

const compareRows = computed(() => {
  const pa = PLANS[cmpA.value];
  const pb = PLANS[cmpB.value];
  if (!pa || !pb) return [];
  return [
    ['Divisão', pa.division || pa.desc, pb.division || pb.desc],
    ['Músculos trabalhados', pa.divisionMuscles || '—', pb.divisionMuscles || '—'],
    ['Descrição da divisão', pa.divisionDescription || '—', pb.divisionDescription || '—'],
    ['Resumo', pa.desc, pb.desc],
    ['Foco estético', pa.meta?.foco || '—', pb.meta?.foco || '—'],
    ['Frequência', pa.meta?.frequencia || '—', pb.meta?.frequencia || '—'],
    ['Estilo & Volume', pa.meta?.estilo || '—', pb.meta?.estilo || '—'],
    ['Fase de aplicação', pa.meta?.fase || '—', pb.meta?.fase || '—'],
    [
      'Dias de treino',
      Object.values(pa.days)
        .map((d) => d?.title)
        .filter(Boolean)
        .join(' • '),
      Object.values(pb.days)
        .map((d) => d?.title)
        .filter(Boolean)
        .join(' • ')
    ]
  ];
});

// ---- 3. Meu Progresso ----
const progressStats = computed(() => {
  const byDate: Record<string, { sets: number; done: number; exercises: Set<string> }> = {};
  const history = store.progress.history || {};
  const exerciseKeys = Object.keys(history);
  exerciseKeys.forEach((key) => {
    (history[key] || []).forEach((entry) => {
      if (!entry || !entry.date) return;
      if (!byDate[entry.date]) byDate[entry.date] = { sets: 0, done: 0, exercises: new Set() };
      byDate[entry.date].exercises.add(entry.exercise || key);
      (entry.sets || []).forEach((set) => {
        byDate[entry.date].sets++;
        if (set.done) byDate[entry.date].done++;
      });
    });
  });

  const dates = Object.keys(byDate).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  const totalSets = dates.reduce((sum, d) => sum + byDate[d].sets, 0);
  const totalDone = dates.reduce((sum, d) => sum + byDate[d].done, 0);
  const recentDates = dates.slice(0, 5).map((date) => ({
    date,
    done: byDate[date].done,
    sets: byDate[date].sets,
    exCount: byDate[date].exercises.size
  }));

  const now = new Date();
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = dateKeyFromDate(d);
    week.push({
      key,
      label: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
      count: byDate[key]?.done || 0
    });
  }
  const maxWeek = Math.max(...week.map((x) => x.count), 1);

  return {
    daysCount: dates.length,
    totalDone,
    totalSets,
    exerciseCount: exerciseKeys.filter((k) => (history[k] || []).length).length,
    week: week.map((x) => ({
      ...x,
      heightPct: Math.max(4, Math.round((x.count / maxWeek) * 100))
    })),
    recentDates
  };
});

const fileInputRef = ref<HTMLInputElement | null>(null);
function triggerImport() {
  fileInputRef.value?.click();
}
async function onFileSelected(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (!confirm('Importar este backup vai substituir o progresso atual neste aparelho. Continuar?')) {
    input.value = '';
    return;
  }
  await store.importProgressFile(file);
  input.value = '';
}

// ---- 4. Experimento & Técnicas ----
const currentExperiment = computed(() => store.progress.experiment[store.currentPlan] || {});
const techDetail = computed(() => getTechInfo(store.activeTechString));
const techGlossaryList = Object.values(ADVANCED_TECHNIQUES_INFO);

const workoutReport = computed(() =>
  computeDayWorkoutReport(store.currentPlan, store.currentDay, store.progress)
);

function askCoachPostWorkout() {
  const r = workoutReport.value;
  store.closeModal();
  coach.drawerOpen = true;
  coach.sendMessage({
    text: `Acabei de concluir o treino de hoje (${r.dayLabel} - ${r.dayTitle}): fiz ${r.doneSets}/${r.totalSets} séries, movimentei cerca de ${r.totalVolumeKg} kg no total${
      r.prsToday.length
        ? ` e bati PR em ${r.prsToday.map((p) => `${p.name} (${p.weightKg}kg)`).join(', ')}`
        : ''
    }. Como avalia meu rendimento e o que devo focar na alimentação pós-treino considerando meu déficit de hoje?`
  });
}

function askCoachWeeklyCheckin() {
  const wDays = progressStats.value.week.filter((d) => d.count > 0).length;
  const wSets = progressStats.value.week.reduce((sum, d) => sum + d.count, 0);
  store.closeModal();
  coach.drawerOpen = true;
  coach.sendMessage({
    text: `Faça meu Check-in Semanal completo: nos últimos 7 dias treinei ${wDays} dia(s) com ${wSets} séries concluídas; na dieta preenchi ${diet.weeklyOverview.loggedDaysCount}/7 dias com média de ${diet.weeklyOverview.avgKcal} kcal/dia e ${diet.weeklyOverview.avgProtein}g de proteína, saldo acumulado de ${diet.weeklyOverview.accumulatedBalance} kcal e peso atual em ${diet.w} kg. O que devo manter ou ajustar na próxima semana (treino e macros)?`
  });
}
</script>

<template>
  <div
    class="app-modal-overlay"
    :class="{ active: Boolean(store.activeModal) }"
    :aria-hidden="!store.activeModal"
    @click.self="store.closeModal()"
  >
    <div v-if="store.activeModal" class="app-modal-card" role="dialog" aria-modal="true">
      <div class="app-modal-header">
        <div class="app-modal-title-group">
          <span class="app-modal-badge">{{ modalMeta.badge }}</span>
          <h3 class="app-modal-title">{{ modalMeta.title }}</h3>
        </div>
        <button
          class="app-modal-close-btn"
          type="button"
          aria-label="Fechar modal"
          title="Fechar (Esc)"
          @click="store.closeModal()"
        >
          ✕ Fechar
        </button>
      </div>

      <div class="app-modal-body">
        <!-- PROGRESSO -->
        <template v-if="store.activeModal === 'progress'">
          <div class="progress-stats">
            <div class="progress-stat">
              <b>{{ progressStats.daysCount }}</b><span>dias registrados</span>
            </div>
            <div class="progress-stat">
              <b>{{ progressStats.totalDone }}</b><span>séries concluídas</span>
            </div>
            <div class="progress-stat">
              <b>{{ progressStats.totalSets }}</b><span>séries com carga</span>
            </div>
            <div class="progress-stat">
              <b>{{ progressStats.exerciseCount }}</b><span>exercícios c/ histórico</span>
            </div>
          </div>

          <div class="progress-section">
            <h4>Últimos 7 dias de treino</h4>
            <div class="progress-days">
              <div v-for="d in progressStats.week" :key="d.key" class="progress-day">
                <div class="progress-day-bar">
                  <div class="progress-day-fill" :style="{ height: d.heightPct + '%' }"></div>
                </div>
                <div class="progress-day-label">{{ d.label }}</div>
                <div class="progress-day-count">{{ d.count }}</div>
              </div>
            </div>
          </div>

          <div class="progress-section">
            <h4>Registros recentes</h4>
            <div class="progress-recent">
              <template v-if="progressStats.recentDates.length">
                <div v-for="r in progressStats.recentDates" :key="r.date" class="progress-recent-item">
                  <b>📅 {{ r.date }}</b>
                  <span>
                    {{ r.done }} séries concluídas · {{ r.sets }} séries registradas · {{ r.exCount }}
                    exercício(s)
                  </span>
                </div>
              </template>
              <div v-else class="history-empty">
                Ainda não há sessões registradas no histórico. Complete séries no treino para ver aqui!
              </div>
            </div>
          </div>

          <div class="progress-actions">
            <button type="button" class="summary-btn progress-action" @click="store.exportProgress()">
              📤 Backup Completo (Treino + Dieta)
            </button>
            <button type="button" class="summary-btn progress-action" @click="triggerImport">
              📥 Restaurar Backup (.json)
            </button>
            <input
              ref="fileInputRef"
              type="file"
              accept=".json,application/json"
              class="hidden"
              @change="onFileSelected"
            />
          </div>
          <div class="progress-note">
            Os dados de treinos, cargas, dieta e combos ficam salvos neste navegador. Exporte um backup completo para não perder o progresso caso troque de aparelho.
          </div>
        </template>

        <!-- RESUMO DE SÉRIES -->
        <template v-else-if="store.activeModal === 'summary'">
          <div class="mb-3.5 text-[13px] opacity-80">
            Total de séries diretas semanais prescritas no plano <b>{{ store.currentPlanObj.label }}</b>:
          </div>
          <div v-for="row in summaryRows" :key="row.name" class="summary-row">
            <span class="sname">{{ row.name }}</span>
            <div class="sbar-track">
              <div class="sbar-fill" :style="{ width: row.pct + '%', background: row.color }"></div>
            </div>
            <span class="sval">{{ row.val }} séries</span>
          </div>
          <div class="mt-4 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3 text-[12px] leading-relaxed">
            💡 <b>Diretriz de Séries para Core / Abdômen:</b><br />
            Para hipertrofia e definição estética dos gomos abdominais sem alargar a linha de cintura, a literatura recomenda entre <b>6 a 8 séries diretas por semana</b> (distribuídas em 2 sessões semanais: foco Infra na elevação de pernas + foco Supra no cabo). Os exercícios compostos pesados (leg press, stiff, remadas) já recrutam a estabilização isométrica do core.
          </div>
        </template>

        <!-- COMPARAR PLANOS -->
        <template v-else-if="store.activeModal === 'compare'">
          <div class="mb-3 text-[12px] opacity-75">
            Compare divisão semanal, volume, músculos trabalhados e estilo entre duas estratégias.
          </div>
          <div class="compare-grid">
            <div>
              <label class="mb-1 block text-[10px] font-bold uppercase text-[var(--ink-faint)]">
                Estratégia A
              </label>
              <select v-model="cmpA">
                <option v-for="k in planKeys" :key="k" :value="k">{{ PLANS[k].label }}</option>
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[10px] font-bold uppercase text-[var(--ink-faint)]">
                Estratégia B
              </label>
              <select v-model="cmpB">
                <option v-for="k in planKeys" :key="k" :value="k">{{ PLANS[k].label }}</option>
              </select>
            </div>
          </div>
          <div class="mt-3.5">
            <table class="compare-table">
              <thead>
                <tr>
                  <th>Parâmetro</th>
                  <th>{{ PLANS[cmpA]?.label }}</th>
                  <th>{{ PLANS[cmpB]?.label }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in compareRows" :key="row[0]">
                  <th>{{ row[0] }}</th>
                  <td>{{ row[1] }}</td>
                  <td>{{ row[2] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>

        <!-- MODO EXPERIMENTO -->
        <template v-else-if="store.activeModal === 'experiment'">
          <div class="mb-3 text-[12px] opacity-75">
            Avaliação rápida de auto-percepção para a estratégia <b>{{ store.currentPlanObj.label }}</b>:
          </div>
          <label
            v-for="[qid, qtext] in EXPERIMENT_QUESTIONS"
            :key="qid"
            class="flex cursor-pointer items-center gap-2.5 border-b border-neutral-500/20 py-2.5 text-[13px]"
          >
            <input
              type="checkbox"
              :checked="Boolean(currentExperiment[qid])"
              class="h-[18px] w-[18px] shrink-0 accent-blue-500"
              @change="
                store.setExperimentAnswer(
                  store.currentPlan,
                  qid,
                  ($event.target as HTMLInputElement).checked
                )
              "
            />
            <span>{{ qtext }}</span>
          </label>
          <p v-if="currentExperiment.updatedAt" class="mt-2.5 text-[11px] opacity-60">
            Última atualização registrada: {{ currentExperiment.updatedAt }}
          </p>
        </template>

        <!-- DETALHE DA TÉCNICA AVANÇADA -->
        <template v-else-if="store.activeModal === 'tech-detail'">
          <div class="adv-tech-card border-none bg-transparent p-0">
            <p class="adv-tech-desc">{{ techDetail.what }}</p>
            <div class="mb-1.5 mt-3.5 text-[12px] font-bold uppercase tracking-wider text-[var(--ink)]">
              ⏱️ Como Executar Passo a Passo:
            </div>
            <ol class="adv-tech-steps">
              <li v-for="(step, idx) in techDetail.steps" :key="idx">{{ step }}</li>
            </ol>
            <div class="mb-1.5 mt-3.5 text-[12px] font-bold uppercase tracking-wider text-[var(--ink)]">
              🎯 Por Que Ela Funciona:
            </div>
            <p class="adv-tech-desc mb-3">{{ techDetail.why }}</p>
            <div class="adv-tech-note"><b>⚠️ Regra de Segurança:</b> {{ techDetail.note }}</div>
          </div>
        </template>

        <!-- GLOSSÁRIO DE TÉCNICAS -->
        <template v-else-if="store.activeModal === 'tech-glossary'">
          <div class="mb-3.5 text-[12.5px] opacity-80">
            As técnicas avançadas são aceleradores de intensidade usados com moderação estratégica nas últimas séries para gerar estímulo máximo sem precisar de treinos longos:
          </div>
          <div v-for="t in techGlossaryList" :key="t.title" class="adv-tech-card">
            <div class="adv-tech-head">
              <h4 class="adv-tech-title">{{ t.title }}</h4>
              <span class="adv-tech-badge">{{ t.badge }}</span>
            </div>
            <p class="adv-tech-desc">{{ t.what }}</p>
            <ol class="adv-tech-steps">
              <li v-for="(s, idx) in t.steps" :key="idx">{{ s }}</li>
            </ol>
              <div class="adv-tech-note"><b>💡 Dica Pro:</b> {{ t.note }}</div>
          </div>
        </template>

        <!-- RESUMO PÓS-TREINO -->
        <template v-else-if="store.activeModal === 'workout-finish'">
          <div class="mb-3 text-xs text-[var(--ink-dim)]">
            Sessão: <b class="text-[var(--ink)]">{{ workoutReport.dayLabel }} — {{ workoutReport.dayTitle }}</b>
          </div>
          <div class="progress-stats">
            <div class="progress-stat">
              <b>{{ workoutReport.doneSets }}/{{ workoutReport.totalSets }}</b>
              <span>séries feitas</span>
            </div>
            <div class="progress-stat">
              <b>{{ workoutReport.totalVolumeKg }} kg</b>
              <span>tonelagem total</span>
            </div>
            <div class="progress-stat">
              <b>{{ workoutReport.prsToday.length }}</b>
              <span>PRs batidos hoje</span>
            </div>
            <div class="progress-stat">
              <b>{{ diet.dayTotals.kcal }}</b>
              <span>kcal consumidas</span>
            </div>
          </div>

          <div
            v-if="workoutReport.prsToday.length"
            class="mt-3 rounded-xl border border-amber-400/45 bg-amber-500/10 p-3 text-xs"
          >
            <div class="font-extrabold text-amber-300">🏆 Novos Recordes Pessoais (PR) hoje:</div>
            <ul class="mt-1 list-disc pl-4 text-[var(--ink)]">
              <li v-for="pr in workoutReport.prsToday" :key="pr.name">
                <b>{{ pr.name }}:</b> {{ pr.weightKg }} kg (+{{ pr.deltaKg }} kg)
              </li>
            </ul>
          </div>

          <div class="mt-3 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3 text-xs text-[var(--ink-dim)]">
            🥗 Pós-treino: você já consumiu <b class="text-[var(--ink)]">{{ diet.dayTotals.protein }}g / {{ diet.protGrams }}g</b> de proteína hoje. Ainda restam <b class="text-[var(--ink)]">{{ diet.dayRemainingToTarget }} kcal</b> na sua meta do dia.
          </div>

          <button
            type="button"
            class="mt-3 w-full cursor-pointer rounded-xl bg-purple-500 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-purple-400"
            @click="askCoachPostWorkout"
          >
            ✨ Pedir análise pós-treino do Coach IA
          </button>
        </template>

        <!-- CHECK-IN SEMANAL (TREINO + DIETA + BALANÇA) -->
        <template v-else-if="store.activeModal === 'weekly-checkin'">
          <div class="mb-3 text-xs text-[var(--ink-dim)]">
            Visão integrada dos últimos 7 dias combinando constância de treino, déficit calórico e balança:
          </div>

          <div class="progress-stats">
            <div class="progress-stat">
              <b>{{ progressStats.week.filter((d) => d.count > 0).length }}</b>
              <span>treinos (7d)</span>
            </div>
            <div class="progress-stat">
              <b>{{ progressStats.week.reduce((s, d) => s + d.count, 0) }}</b>
              <span>séries na semana</span>
            </div>
            <div class="progress-stat">
              <b>{{ diet.weeklyOverview.avgKcal }}</b>
              <span>média kcal/dia</span>
            </div>
            <div class="progress-stat">
              <b>{{ diet.weeklyOverview.avgProtein }}g</b>
              <span>média prot/dia</span>
            </div>
          </div>

          <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3 text-xs">
              <div class="text-[10px] font-bold uppercase text-[var(--ink-faint)]">Déficit Acumulado (7d)</div>
              <div
                class="mt-0.5 font-['Bebas_Neue'] text-2xl"
                :class="diet.weeklyOverview.accumulatedBalance <= 0 ? 'text-emerald-400' : 'text-red-400'"
              >
                {{ diet.weeklyOverview.accumulatedBalance > 0 ? '+' : '' }}{{ diet.weeklyOverview.accumulatedBalance }} kcal
              </div>
              <div class="text-[11px] text-[var(--ink-dim)]">
                {{ diet.weeklyOverview.loggedDaysCount }}/7 dias preenchidos na dieta
              </div>
            </div>

            <div class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3 text-xs">
              <div class="text-[10px] font-bold uppercase text-[var(--ink-faint)]">Balança &amp; Alvo</div>
              <div class="mt-0.5 font-['Bebas_Neue'] text-2xl text-blue-400">
                {{ diet.w }} kg → {{ diet.targetW }} kg
              </div>
              <div class="text-[11px] text-[var(--ink-dim)]">
                <template v-if="diet.weightTrend.entries.length >= 2">
                  Tendência registrada: {{ diet.weightTrend.deltaKg > 0 ? '+' : '' }}{{ diet.weightTrend.deltaKg }} kg
                </template>
                <template v-else>
                  Faltam {{ diet.toLoseRemaining }} kg (registre pesagens em Dieta)
                </template>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="mt-3 w-full cursor-pointer rounded-xl bg-purple-500 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-purple-400"
            @click="askCoachWeeklyCheckin"
          >
            ✨ Gerar plano da próxima semana no Coach IA
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
