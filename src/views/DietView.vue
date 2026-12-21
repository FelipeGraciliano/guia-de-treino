<script setup lang="ts">
import { computed, ref } from 'vue';
import { formatIsoDate, useDietStore } from '../stores/dietStore';
import { useAppStore } from '../stores/appStore';
import { useCoachStore } from '../stores/coachStore';
import DietTrackerPanel from '../components/diet/DietTrackerPanel.vue';

const diet = useDietStore();
const appStore = useAppStore();
const coach = useCoachStore();
const activeTab = ref<'diary' | 'goals'>('diary');
const dietBackupInputRef = ref<HTMLInputElement | null>(null);
const coachAvatarSrc = `${import.meta.env.BASE_URL}assets/coach-avatar.jpg`;
const manualSavedAt = ref('');
const weighInput = ref<number>(diet.w);
const weighDate = ref<string>(formatIsoDate(new Date()));

function handleLogWeight() {
  const ok = diet.logWeight(weighInput.value, weighDate.value);
  if (!ok) {
    appStore.showToast('Digite um peso válido (ex.: 89.2 kg)');
    return;
  }
  appStore.showToast(`⚖️ Peso ${weighInput.value} kg registrado!`);
}

const weightChartBars = computed(() => {
  const entries = diet.weightTrend.entries;
  if (!entries.length) return [];
  const weights = entries.map((e) => e.weight);
  const minW = Math.min(...weights) - 1;
  const maxW = Math.max(...weights) + 1;
  const span = Math.max(1, maxW - minW);
  return entries.map((e) => ({
    ...e,
    shortDate: e.date.slice(5).split('-').reverse().join('/'),
    heightPct: Math.max(12, Math.min(100, Math.round(((e.weight - minW) / span) * 100)))
  }));
});

const manualCoachFeedback = computed(() => {
  const deficit = diet.tdee - (Number(diet.state.manualCalories) || diet.targetCals);
  const pct = Math.round((deficit / Math.max(1, diet.tdee)) * 100);
  const weeklyKg = ((deficit * 7) / 7700).toFixed(2);
  const cal = Number(diet.state.manualCalories) || diet.targetCals;
  const prot = Number(diet.state.manualProtein) || diet.protGrams;
  const pKg = Number((prot / Math.max(1, diet.w)).toFixed(2));

  let tone: 'good' | 'strong' | 'warn' = 'good';
  let calSummary = '';

  if (deficit <= 0) {
    tone = 'warn';
    calSummary = `Com ${cal} kcal frente ao GCD de ${diet.tdee} kcal, não há déficit ativo (${deficit > 0 ? '-' : '+'}${Math.abs(deficit)} kcal). Ajuste seu GCD real ou reduza as calorias se o objetivo for secar.`;
  } else if (deficit < 250) {
    tone = 'good';
    calSummary = `Déficit leve de -${deficit} kcal/dia (-${pct}% · ~${weeklyKg} kg/sem). Bem confortável para manter performance, porém com redução mais gradual na balança.`;
  } else if (deficit <= 550) {
    tone = 'good';
    calSummary = `🔥 Déficit equilibrado de -${deficit} kcal/dia (-${pct}% · ~${weeklyKg} kg/sem). Faixa ideal para perder gordura preservando volume e força.`;
  } else if (deficit <= 800 && cal >= 1500) {
    tone = 'strong';
    calSummary = `⚡ Déficit forte de -${deficit} kcal/dia (-${pct}% · ~${weeklyKg} kg/sem). Resultado mais rápido! Garanta ${diet.waterLiters}L de água, sono regulado e use o Modo Manutenção em algum dia de treino pesado caso sinta queda de força.`;
  } else {
    tone = 'warn';
    calSummary = `⚠️ Corte muito agressivo (-${deficit} kcal/dia / ${cal} kcal). Risco maior de fadiga e perda de massa magra — se estiver secando bem sem fome extrema, confira se seu GCD real não está superestimado acima.`;
  }

  let protSummary = '';
  if (pKg >= 1.6) {
    protSummary = `🥩 Proteína em ${prot}g (${pKg}g/kg): ótima cobertura para blindar os músculos no déficit.`;
  } else if (pKg >= 1.4) {
    protSummary = `🥩 Proteína em ${prot}g (${pKg}g/kg): dentro do mínimo seguro! Nos dias mais pesados, tentar encostar em ~145–155g ajuda ainda mais na saciedade e preservação muscular.`;
  } else {
    protSummary = `⚠️ Proteína em ${prot}g (${pKg}g/kg) está abaixo do ideal para corte (~1.5 a 2.0g/kg). Subir 15–25g de proteína (ex.: frango ou 1 scoop de whey) protege melhor o shape.`;
  }

  return { tone, deficit, pct, weeklyKg, calSummary, protSummary };
});

function applyManualTargets() {
  diet.state.useManualTargets = true;
  if (!diet.state.manualCalories || diet.state.manualCalories < 1000) {
    diet.state.manualCalories = 1900;
  }
  if (!diet.state.manualProtein || diet.state.manualProtein < 50) {
    diet.state.manualProtein = 145;
  }
  manualSavedAt.value = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
  appStore.showToast(
    `✅ Meta aplicada: ${diet.targetCals} kcal · ${diet.protGrams}g proteína`
  );
}

function askCoachAboutManualDeficit() {
  applyManualTargets();
  coach.drawerOpen = true;
  coach.sendMessage({
    text: `Ajustei minha dieta manual para ${diet.targetCals} kcal/dia e ${diet.protGrams}g de proteína (idade ${diet.a} anos, peso ${diet.w} kg, altura ${diet.h} cm, GCD ${diet.tdee} kcal, déficit de -${diet.def} kcal/dia). O que você acha dessa estratégia para secar mantendo força e braços cheios?`
  });
}

async function onBackupFileSelected(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (!confirm('Importar este backup vai restaurar seus treinos, dieta e combos salvos neste aparelho. Continuar?')) {
    input.value = '';
    return;
  }
  await appStore.importProgressFile(file);
  input.value = '';
}
</script>

<template>
  <main class="diet-page-wrap">
    <!-- Barra de Progresso Rumo à Meta (Sempre visível) -->
    <div class="diet-progress-card">
      <div class="dpc-top">
        <span>
          🏆 <b>Rumo ao Físico Alvo ({{ diet.targetW }} kg · Estrutura Forte e Seca)</b>
        </span>
        <span class="dpc-pct">{{ diet.progressPct }}% concluído</span>
      </div>
      <div class="dpc-track">
        <div class="dpc-fill" :style="{ width: diet.progressPct + '%' }"></div>
      </div>
      <div class="dpc-bottom">
        <span>Início: <b>104 kg</b></span>
        <span>
          Atual na Balança: <b>{{ diet.w }} kg</b> (-{{ diet.lostSoFar.toFixed(1) }} kg)
        </span>
        <span>
          Alvo: <b>{{ diet.targetW }} kg</b> (faltam apenas {{ diet.toLoseRemaining }} kg!)
        </span>
      </div>
    </div>

    <!-- Sub-abas da Dieta -->
    <div class="mb-4 flex gap-2">
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-extrabold transition"
        :class="
          activeTab === 'diary'
            ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-400'
            : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)] hover:text-[var(--ink)]'
        "
        @click="activeTab = 'diary'"
      >
        🍽️ Diário &amp; Déficit (Hoje / Semana)
      </button>
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-extrabold transition"
        :class="
          activeTab === 'goals'
            ? 'border-[var(--ink)] bg-[var(--card2)] text-[var(--ink)]'
            : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)] hover:text-[var(--ink)]'
        "
        @click="activeTab = 'goals'"
      >
        ⚙️ Metas, TMB &amp; Balança
      </button>
    </div>

    <!-- SUB-ABA 1: DIÁRIO ALIMENTAR & DÉFICIT -->
    <DietTrackerPanel v-if="activeTab === 'diary'" @open-goals="activeTab = 'goals'" />

    <!-- SUB-ABA 2: CALCULADORA DE METAS, MACROS & BALANÇA -->
    <div v-else>
      <div class="diet-inputs-grid">
        <div class="diet-input-item">
          <label for="dietWeightInput">Peso Atual (kg):</label>
          <input id="dietWeightInput" v-model.number="diet.state.weight" type="number" step="0.1" />
        </div>
        <div class="diet-input-item">
          <label for="dietHeightInput">Altura (cm):</label>
          <input id="dietHeightInput" v-model.number="diet.state.height" type="number" step="1" />
        </div>
        <div class="diet-input-item">
          <label for="dietAgeInput">Idade (anos):</label>
          <input id="dietAgeInput" v-model.number="diet.state.age" type="number" step="1" min="14" max="90" />
        </div>
        <div class="diet-input-item">
          <label for="dietTargetInput">Peso Alvo (kg):</label>
          <input
            id="dietTargetInput"
            v-model.number="diet.state.targetWeight"
            type="number"
            step="0.5"
          />
        </div>
        <div class="diet-input-item">
          <label for="dietActivityInput">Nível de Atividade:</label>
          <select id="dietActivityInput" v-model.number="diet.state.activity">
            <option :value="1.35">Leve (3 treinos/semana)</option>
            <option :value="1.45">Moderado (5 treinos + bike - Padrão)</option>
            <option :value="1.55">Intenso (5 treinos + cardio diário)</option>
          </select>
        </div>
        <div class="diet-input-item">
          <label for="dietDeficitInput">Déficit Diário (Fórmula):</label>
          <select id="dietDeficitInput" v-model.number="diet.state.customDeficit">
            <option :value="350">Suave (-350 kcal / ~350g por semana)</option>
            <option :value="450">Ideal (-450 kcal / ~500g por semana)</option>
            <option :value="600">Acelerado (-600 kcal / ~650g por semana)</option>
            <option :value="750">Intenso (-750 kcal / ~800g por semana)</option>
          </select>
        </div>
      </div>

      <!-- Ajuste Manual / Real da Dieta (ex.: 1.850–1.950 kcal e 135–155g Prot) -->
      <div class="mb-4 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[var(--ink)]">🎯 Reajustar Meta de Déficit &amp; Proteína</div>
            <div class="text-[11px] text-[var(--ink-dim)]">
              Use suas calorias/proteínas exatas da prática caso sejam diferentes da fórmula.
            </div>
          </div>
          <div class="flex gap-1.5">
            <button
              type="button"
              class="cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition"
              :class="
                !diet.state.useManualTargets
                  ? 'border-blue-400 bg-blue-500/20 text-blue-300'
                  : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)]'
              "
              @click="diet.state.useManualTargets = false"
            >
              ⚡ Fórmula Auto
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition"
              :class="
                diet.state.useManualTargets
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                  : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)]'
              "
              @click="diet.state.useManualTargets = true"
            >
              🎛️ Meta Manual
            </button>
          </div>
        </div>

        <div v-if="diet.state.useManualTargets" class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 space-y-1.5">
            <label for="manualCalInput" class="block text-[10.5px] font-bold uppercase text-[var(--ink-faint)]">
              Meta no Déficit (kcal/dia)
            </label>
            <input
              id="manualCalInput"
              v-model.number="diet.state.manualCalories"
              type="number"
              step="25"
              min="1000"
              class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-sm font-extrabold text-[var(--ink)] outline-none"
            />
            <div class="flex flex-wrap gap-1">
              <button
                v-for="kc in [1850, 1900, 1950]"
                :key="kc"
                type="button"
                class="cursor-pointer rounded-md border px-2 py-0.5 text-[10px] font-bold"
                :class="
                  diet.state.manualCalories === kc
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                    : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
                "
                @click="diet.state.manualCalories = kc"
              >
                {{ kc }} kcal
              </button>
            </div>
          </div>

          <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 space-y-1.5">
            <label for="manualProtInput" class="block text-[10.5px] font-bold uppercase text-[var(--ink-faint)]">
              Meta de Proteína (g/dia)
            </label>
            <input
              id="manualProtInput"
              v-model.number="diet.state.manualProtein"
              type="number"
              step="5"
              min="50"
              class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-sm font-extrabold text-[var(--ink)] outline-none"
            />
            <div class="flex flex-wrap gap-1">
              <button
                v-for="pr in [135, 145, 155]"
                :key="pr"
                type="button"
                class="cursor-pointer rounded-md border px-2 py-0.5 text-[10px] font-bold"
                :class="
                  diet.state.manualProtein === pr
                    ? 'border-red-400 bg-red-500/20 text-red-300'
                    : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
                "
                @click="diet.state.manualProtein = pr"
              >
                {{ pr }}g
              </button>
            </div>
          </div>

          <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 space-y-1.5">
            <label for="manualTdeeInput" class="block text-[10.5px] font-bold uppercase text-[var(--ink-faint)]">
              GCD / Manutenção (opcional)
            </label>
            <input
              id="manualTdeeInput"
              v-model.number="diet.state.manualTdee"
              type="number"
              step="50"
              min="1200"
              :placeholder="`Auto (${diet.estimatedTdee})`"
              class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-sm font-extrabold text-[var(--ink)] outline-none"
            />
            <div class="flex items-center justify-between text-[10px] text-[var(--ink-faint)]">
              <span>Déficit real: <b>-{{ diet.def }} kcal/dia</b></span>
              <button
                v-if="diet.state.manualTdee"
                type="button"
                class="cursor-pointer text-blue-400 underline"
                @click="diet.state.manualTdee = null"
              >
                Usar Auto
              </button>
            </div>
          </div>

          <!-- Botões de ação da meta manual -->
          <div class="sm:col-span-3 flex flex-wrap items-center justify-between gap-2 pt-1">
            <span class="text-[11px] text-[var(--ink-dim)]">
              <template v-if="manualSavedAt">
                ✅ Aplicado às {{ manualSavedAt }} · Meta ativa no Diário: <b>{{ diet.targetCals }} kcal / {{ diet.protGrams }}g P</b>
              </template>
              <template v-else>
                Defina suas calorias e proteínas acima e confirme abaixo:
              </template>
            </span>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                class="cursor-pointer rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-emerald-950 shadow-sm hover:bg-emerald-400 active:scale-95"
                @click="applyManualTargets"
              >
                ✅ Salvar &amp; Aplicar Meta
              </button>
              <button
                type="button"
                class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
                @click="activeTab = 'diary'"
              >
                🍽️ Ir pro Diário
              </button>
            </div>
          </div>

          <!-- Feedback automático do Coach sobre o Déficit Manual -->
          <div
            class="sm:col-span-3 rounded-xl border p-3 text-xs leading-relaxed"
            :class="{
              'border-emerald-500/40 bg-emerald-500/10': manualCoachFeedback.tone === 'good',
              'border-blue-500/40 bg-blue-500/10': manualCoachFeedback.tone === 'strong',
              'border-amber-500/45 bg-amber-500/10': manualCoachFeedback.tone === 'warn'
            }"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-2 font-extrabold text-[var(--ink)]">
                <img
                  :src="coachAvatarSrc"
                  alt="Avatar do Coach"
                  class="h-6 w-6 rounded-full object-cover object-top ring-1 ring-purple-400/60"
                />
                <span>Feedback do Coach sobre seu Déficit Manual</span>
              </div>
              <button
                type="button"
                class="cursor-pointer rounded-lg border border-purple-400/45 bg-purple-500/15 px-2.5 py-1 text-[10.5px] font-bold text-purple-300 hover:bg-purple-500/25"
                @click="askCoachAboutManualDeficit"
              >
                ✨ Avaliar no Coach IA
              </button>
            </div>
            <p class="text-[11.5px] text-[var(--ink)]">{{ manualCoachFeedback.calSummary }}</p>
            <p class="mt-1 text-[11.5px] text-[var(--ink-dim)]">{{ manualCoachFeedback.protSummary }}</p>
          </div>
        </div>
      </div>

      <div class="diet-mode-tabs">
        <button
          type="button"
          class="diet-tab-btn"
          :class="{ active: diet.state.mode === 'deficit' }"
          @click="diet.state.mode = 'deficit'"
        >
          🔥 Modo Déficit (Secar Gordura)
        </button>
        <button
          type="button"
          class="diet-tab-btn"
          :class="{ active: diet.state.mode === 'maintenance' }"
          @click="diet.state.mode = 'maintenance'"
        >
          🛡️ Modo Manutenção (Dia Livre / Descanso)
        </button>
      </div>

      <div class="diet-stat-cards">
        <div class="diet-stat-card" :class="{ 'active-highlight': diet.state.mode === 'deficit' }">
          <span class="dsc-tag">CALORIAS DO DIA</span>
          <b class="dsc-val">{{ diet.targetCals }} <span>kcal</span></b>
          <span class="dsc-note">
            {{
              diet.state.mode === 'deficit'
                ? `Déficit de -${diet.def} kcal sobre a manutenção`
                : 'Calorias para manter 100% o peso estável'
            }}
          </span>
        </div>
        <div class="diet-stat-card">
          <span class="dsc-tag">TAXA BASAL (TMB)</span>
          <b class="dsc-val">{{ diet.bmr }} <span>kcal</span></b>
          <span class="dsc-note">Gasto mínimo para funções vitais</span>
        </div>
        <div
          class="diet-stat-card"
          :class="{ 'active-highlight': diet.state.mode === 'maintenance' }"
        >
          <span class="dsc-tag">MANUTENÇÃO TOTAL (GCD)</span>
          <b class="dsc-val">{{ diet.tdee }} <span>kcal</span></b>
          <span class="dsc-note">Comer até aqui NÃO engorda</span>
        </div>
      </div>

      <h4 class="mb-2.5 mt-5 text-[13px] uppercase tracking-wider text-[var(--ink-dim)]">
        🍽️ Meta Diária de Macronutrientes ({{
          diet.state.mode === 'deficit' ? 'Secando Gordura' : 'Mantendo Peso'
        }})
      </h4>
      <div class="macro-cards-grid">
        <div class="macro-card macro-prot">
          <div class="mc-head"><span>🥩 Proteína</span><b>{{ diet.protGrams }}g</b></div>
          <div class="mc-sub">{{ diet.pPerKg }}g/kg · {{ diet.protCals }} kcal</div>
          <div class="mc-desc">
            Segura a musculatura dos braços e peitoral enquanto a gordura queima.
          </div>
        </div>
        <div class="macro-card macro-carb">
          <div class="mc-head"><span>🍚 Carboidratos</span><b>{{ diet.carbGrams }}g</b></div>
          <div class="mc-sub">
            {{ (diet.carbGrams / diet.w).toFixed(1) }}g/kg · {{ diet.remainingCals }} kcal
          </div>
          <div class="mc-desc">
            Combustível para treinar pesado e garantir o pump muscular nos treinos.
          </div>
        </div>
        <div class="macro-card macro-fat">
          <div class="mc-head"><span>🥑 Gorduras Boas</span><b>{{ diet.fatGrams }}g</b></div>
          <div class="mc-sub">{{ diet.fPerKg }}g/kg · {{ diet.fatCals }} kcal</div>
          <div class="mc-desc">Produção de testosterona e lubrificação articular.</div>
        </div>
        <div class="macro-card macro-water">
          <div class="mc-head"><span>💧 Água Mínima</span><b>{{ diet.waterLiters }}L</b></div>
          <div class="mc-sub">40ml por kg de peso</div>
          <div class="mc-desc">Elimina retenção líquida e acelera a síntese proteica.</div>
        </div>
      </div>

      <div class="scale-guide-card">
        <div class="sg-title">⚖️ Como Pesar na sua Balança de Cozinha</div>
        <div class="sg-alert">
          <b>💡 Regra Cru vs Grelhado:</b> A carne perde cerca de 25% a 30% de água na chapa. Se
          você pesar <b>já grelhado</b>, 100g tem <b>~31g de proteína</b>. Se pesar <b>cru</b>,
          100g tem <b>~23g de proteína</b>. Mantenha sempre o mesmo padrão!
        </div>
        <div class="scale-table-wrap">
          <table class="scale-table">
            <thead>
              <tr>
                <th>Alimento</th>
                <th>Porção</th>
                <th>Prot</th>
                <th>Carb</th>
                <th>Gord</th>
                <th>Kcal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Peito de frango</b> (grelhado)</td><td>100g</td><td>31g</td><td>0g</td><td>3g</td><td>155 kcal</td>
              </tr>
              <tr>
                <td><b>Patinho moído</b> (grelhado)</td><td>100g</td><td>32g</td><td>0g</td><td>6g</td><td>185 kcal</td>
              </tr>
              <tr>
                <td><b>Ovos inteiros</b></td><td>2 médios</td><td>13g</td><td>1g</td><td>10g</td><td>145 kcal</td>
              </tr>
              <tr>
                <td><b>Arroz branco</b> (cozido)</td><td>100g</td><td>2.5g</td><td>28g</td><td>0.2g</td><td>130 kcal</td>
              </tr>
              <tr>
                <td><b>Batata inglesa</b> (cozida)</td><td>100g</td><td>2g</td><td>19g</td><td>0.1g</td><td>85 kcal 🔥</td>
              </tr>
              <tr>
                <td><b>Banana prata</b></td><td>1 média (~100g)</td><td>1.2g</td><td>23g</td><td>0.2g</td><td>90 kcal</td>
              </tr>
              <tr>
                <td><b>Azeite de oliva</b></td><td>1 colher sopa (~10g)</td><td>0g</td><td>0g</td><td>10g</td><td>90 kcal ⚠️</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="scale-note">
          ⚠️ <b>Atenção ao azeite/óleo:</b> Não jogue direto da garrafa na frigideira! Um fio
          despretensioso pode adicionar 200 a 300 kcal invisíveis. Pese a colher na balança.
        </div>
      </div>

      <div class="diet-safe-card">
        <b>🛡️ O que fazer se não conseguir bater a meta ou tiver evento social?</b>
        <p>
          1. <b>Mude para o Modo Manutenção:</b> Bater até <b>{{ diet.tdee }} kcal</b> no dia NÃO te
          faz engordar. Ele apenas mantém seu peso exatamente onde está por 24 horas.
        </p>
        <p>
          2. <b>Sem desespero:</b> Se exagerar em uma refeição,
          <b>NÃO faça jejum punitivo de 24h</b> nem corte carboidratos a zero no dia seguinte. Apenas
          volte ao plano normal.
        </p>
        <p>
          3. <b>Foco nas Proteínas:</b> Mesmo em dias atípicos, busque bater os
          <b>~{{ diet.protGrams }}g de proteína</b> para não perder músculo.
        </p>
      </div>

      <div class="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[var(--ink)]">⚖️ Histórico na Balança &amp; Tendência</div>
            <p class="mt-0.5 text-[11px] text-[var(--ink-dim)]">
              Registre sua pesagem 1–2× por semana para acompanhar a evolução real junto do déficit.
            </p>
          </div>
          <span
            v-if="diet.weightTrend.entries.length >= 2"
            class="rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
            :class="
              diet.weightTrend.deltaKg <= 0
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                : 'border-amber-500/40 bg-amber-500/15 text-amber-300'
            "
          >
            {{ diet.weightTrend.deltaKg > 0 ? '+' : '' }}{{ diet.weightTrend.deltaKg }} kg no período
          </span>
        </div>

        <div class="flex flex-wrap items-end gap-2">
          <div>
            <label class="mb-1 block text-[10px] font-bold uppercase text-[var(--ink-faint)]">Peso (kg)</label>
            <input
              v-model.number="weighInput"
              type="number"
              step="0.1"
              class="w-24 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink)] outline-none"
            />
          </div>
          <div>
            <label class="mb-1 block text-[10px] font-bold uppercase text-[var(--ink-faint)]">Data</label>
            <input
              v-model="weighDate"
              type="date"
              class="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none"
            />
          </div>
          <button
            type="button"
            class="cursor-pointer rounded-xl bg-blue-500 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-400"
            @click="handleLogWeight"
          >
            📌 Registrar Peso
          </button>
        </div>

        <div v-if="weightChartBars.length" class="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          <div
            v-for="wb in weightChartBars"
            :key="wb.date"
            class="flex flex-col items-center rounded-lg border border-[var(--line)] bg-[var(--card)] p-1.5"
          >
            <span class="text-[10px] font-extrabold text-[var(--ink)]">{{ wb.weight }}</span>
            <div class="my-1 flex h-12 w-full items-end rounded bg-black/25 p-0.5">
              <div
                class="w-full rounded-sm bg-blue-400"
                :style="{ height: wb.heightPct + '%' }"
              ></div>
            </div>
            <span class="text-[9px] text-[var(--ink-faint)]">{{ wb.shortDate }}</span>
          </div>
        </div>

        <div v-if="diet.weightTrend.recentDesc.length" class="space-y-1">
          <div
            v-for="entry in diet.weightTrend.recentDesc"
            :key="entry.date"
            class="flex items-center justify-between rounded-lg bg-[var(--card)] px-2.5 py-1.5 text-xs"
          >
            <span>
              📅 <b>{{ entry.date.split('-').reverse().join('/') }}</b> · {{ entry.weight }} kg
            </span>
            <button
              type="button"
              class="cursor-pointer text-[11px] text-[var(--ink-faint)] hover:text-red-400"
              @click="diet.removeWeightEntry(entry.date)"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      <div class="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3.5">
        <div class="text-xs font-extrabold text-[var(--ink)]">🛡️ Backup Completo (Treino + Dieta + Combos)</div>
        <p class="mt-1 text-[11px] text-[var(--ink-dim)]">
          Salve um arquivo JSON com seu histórico de cargas, registros da dieta, alimentos personalizados e combos para não perder nada ao trocar de celular ou limpar o navegador.
        </p>
        <div class="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="appStore.exportProgress()"
          >
            📤 Exportar Backup Completo
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="dietBackupInputRef?.click()"
          >
            📥 Restaurar Backup (.json)
          </button>
          <input
            ref="dietBackupInputRef"
            type="file"
            accept=".json,application/json"
            class="hidden"
            @change="onBackupFileSelected"
          />
        </div>
      </div>
    </div>
  </main>
</template>
