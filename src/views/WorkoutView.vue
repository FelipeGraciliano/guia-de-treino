<script setup lang="ts">
import { computed, ref } from 'vue';
import type { DayKey, SplitItem } from '../types/workout';
import { useAppStore } from '../stores/appStore';
import { CATEGORY_LABELS, PLANS, normSearch, planMatchesFilter } from '../data/plans';
import { exId, setsCountFromScheme, todayDayKey, todayStr } from '../utils/exerciseHelpers';
import StrategyPanel from '../components/StrategyPanel.vue';
import ExerciseCard from '../components/ExerciseCard.vue';

const store = useAppStore();
const currentCategoryFilter = ref<string>('all');
const planSearchTerm = ref<string>('');
const planPickerOpen = ref<boolean>(false);
const dayNavRef = ref<HTMLElement | null>(null);
const totalPlansCount = Object.keys(PLANS).length;

function pickPlanAndCollapse(pk: string) {
  store.selectPlan(pk);
  planPickerOpen.value = false;
}

const availableCategories = computed(() => {
  const present = new Set<string>(['all']);
  Object.keys(PLANS).forEach((pk) => {
    const p = PLANS[pk];
    if (p.category) present.add(p.category);
    if ((p.tags || []).includes('EXPERIMENTAL')) present.add('EXP');
  });
  return Object.keys(CATEGORY_LABELS).filter((k) => present.has(k));
});

function searchablePlanText(planKey: string): string {
  const p = PLANS[planKey];
  if (!p) return '';
  const dayText = Object.values(p.days || {}).map((d) => [d?.division, d?.muscles].join(' '));
  return normSearch(
    [
      p.label,
      p.desc,
      p.category,
      ...(p.tags || []),
      ...(p.meta ? Object.values(p.meta) : []),
      p.division,
      p.divisionMuscles,
      p.divisionDescription,
      ...dayText
    ].join(' ')
  );
}

const visiblePlans = computed(() => {
  const q = normSearch(planSearchTerm.value);
  return Object.keys(PLANS).filter(
    (pk) =>
      planMatchesFilter(pk, currentCategoryFilter.value) &&
      (!q || searchablePlanText(pk).includes(q))
  );
});

function setCategory(catKey: string) {
  currentCategoryFilter.value = catKey;
  if (visiblePlans.value.length && !visiblePlans.value.includes(store.currentPlan)) {
    store.selectPlan(visiblePlans.value[0]);
  }
}

const activePlanData = computed(() => PLANS[store.currentPlan] || PLANS.rec);
const activeDayKeys = computed(() => Object.keys(activePlanData.value.days) as DayKey[]);
const effectiveDayKey = computed<DayKey>(() =>
  activePlanData.value.days[store.currentDay]
    ? store.currentDay
    : activeDayKeys.value[0] || 'seg'
);
const activeDayData = computed(() => activePlanData.value.days[effectiveDayKey.value]);

const todayWeekday = todayDayKey();
const hasTodayInPlan = computed(() => Boolean(activePlanData.value.days[todayWeekday as DayKey]));
const isViewingToday = computed(() => effectiveDayKey.value === todayWeekday);

const dayProgress = computed(() => {
  const d = activeDayData.value;
  if (!d) return { total: 0, done: 0, pct: 0 };
  let total = 0;
  let done = 0;
  const today = todayStr();
  d.groups.forEach((g, gi) => {
    g.exercises.forEach((ex, ei) => {
      const sets = setsCountFromScheme(ex.scheme);
      total += sets;
      const saved = store.progress.checks[exId(store.currentPlan, effectiveDayKey.value, gi, ei)];
      if (saved && saved.date === today && Array.isArray(saved.sets)) {
        done += saved.sets.slice(0, sets).filter(Boolean).length;
      }
    });
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
});

function handleJumpDay(dayKey: DayKey) {
  store.selectDay(store.currentPlan, dayKey);
  dayNavRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function isEmergency(k: string) {
  return k === 'em' || k === 'em4';
}
function isRecommended(k: string) {
  return k === 'rec' || k === 'rec_pump';
}
function splitWidthStyle(item: SplitItem) {
  return { width: `${item[2]}%`, background: `var(--${item[1]})` };
}
</script>

<template>
  <div>
    <!-- Barra Compacta do Plano Atual (Modo Academia Rápida) -->
    <div class="mx-auto mt-3.5 max-w-[980px] px-4">
      <div class="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--card)] px-3.5 py-2.5 backdrop-blur-md">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
              Plano Ativo
            </span>
            <span class="truncate text-sm font-extrabold text-[var(--ink)]">
              {{ activePlanData.label }}
            </span>
          </div>
          <div v-if="activePlanData.division" class="mt-0.5 truncate text-[11px] text-[var(--ink-dim)]">
            {{ activePlanData.division }} · {{ dayProgress.done }}/{{ dayProgress.total }} séries hoje ({{ dayProgress.pct }}%)
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            v-if="hasTodayInPlan && !isViewingToday"
            type="button"
            class="cursor-pointer rounded-xl border border-emerald-500/45 bg-emerald-500/15 px-3 py-1.5 text-xs font-extrabold text-emerald-300 hover:bg-emerald-500/25"
            @click="handleJumpDay(todayWeekday as DayKey)"
          >
            ⚡ Treino de Hoje
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="planPickerOpen = !planPickerOpen"
          >
            {{ planPickerOpen ? '✕ Fechar Planos' : `🔀 Trocar Plano (${totalPlansCount})` }}
          </button>
        </div>
      </div>
    </div>

    <template v-if="planPickerOpen">
      <div class="cat-filter">
        <button
          v-for="catKey in availableCategories"
          :key="catKey"
          type="button"
          class="cat-btn"
          :class="{ active: catKey === currentCategoryFilter }"
          @click="setCategory(catKey)"
        >
          {{ CATEGORY_LABELS[catKey] }}
        </button>
      </div>

      <div class="library-tools">
        <input
          v-model="planSearchTerm"
          class="plan-search"
          type="search"
          placeholder="🔎 Buscar estratégia, foco ou divisão…"
          autocomplete="off"
        />
      </div>

      <div class="plan-switch">
        <button
          v-for="pk in visiblePlans"
          :key="pk"
          type="button"
          class="plan-btn"
          :class="{
            active: pk === store.currentPlan,
            highlight: isEmergency(pk),
            recommended: isRecommended(pk)
          }"
          @click="pickPlanAndCollapse(pk)"
        >
          <span class="pname">{{ isEmergency(pk) ? '🚨 ' : '' }}{{ PLANS[pk].label }}</span>
          <span class="pdesc">{{ PLANS[pk].desc }}</span>
          <span v-if="PLANS[pk].division" class="pdiv" :title="PLANS[pk].division">
            {{ PLANS[pk].division }}
          </span>
        </button>
      </div>
    </template>

    <!-- Barra de Ações Rápidas -->
    <div class="quick-toolbar">
      <button class="quick-btn" type="button" @click="store.openModal('weekly-checkin')">
        <span class="qbtn-icon">🏅</span>
        <span class="qbtn-label">Check-in Semana</span>
      </button>
      <button class="quick-btn" type="button" @click="store.openModal('progress')">
        <span class="qbtn-icon">📈</span>
        <span class="qbtn-label">Meu Progresso</span>
      </button>
      <button class="quick-btn" type="button" @click="store.openModal('summary')">
        <span class="qbtn-icon">📊</span>
        <span class="qbtn-label">Resumo de Séries</span>
      </button>
      <button class="quick-btn" type="button" @click="store.openModal('compare')">
        <span class="qbtn-icon">⚖️</span>
        <span class="qbtn-label">Comparar Planos</span>
      </button>
      <button class="quick-btn" type="button" @click="store.openModal('experiment')">
        <span class="qbtn-icon">🧪</span>
        <span class="qbtn-label">Modo Experimento</span>
      </button>
      <button class="quick-btn" type="button" @click="store.openModal('tech-glossary')">
        <span class="qbtn-icon">🔥</span>
        <span class="qbtn-label">Técnicas Avançadas</span>
      </button>
      <RouterLink to="/dieta" class="quick-btn quick-diet-btn">
        <span class="qbtn-icon">🥗</span>
        <span class="qbtn-label">Dieta &amp; Déficit →</span>
      </RouterLink>
    </div>

    <!-- Painel de Estratégia -->
    <StrategyPanel :plan-key="store.currentPlan" @jump-day="handleJumpDay" />

    <!-- Navegação dos Dias -->
    <nav id="dayNav" ref="dayNavRef" class="days">
      <button
        v-for="dk in activeDayKeys"
        :key="dk"
        type="button"
        class="day-btn"
        :class="{ active: dk === effectiveDayKey }"
        :data-day="dk"
        @click="store.selectDay(store.currentPlan, dk)"
      >
        <span
          class="dot"
          :style="{ background: `var(--${activePlanData.days[dk]?.color || 'seg'})` }"
        ></span>
        {{ activePlanData.days[dk]?.label
        }}{{ store.isDayDoneToday(store.currentPlan, dk) ? ' ✓' : '' }}
        <span v-if="dk === todayWeekday" class="today-tag">hoje</span>
      </button>
    </nav>

    <!-- Exercícios do Dia -->
    <main v-if="activeDayData">
      <div class="day-panel active" :class="`plan-${store.currentPlan}`">
        <div class="day-title">
          <h2>{{ activeDayData.label }} — {{ activeDayData.title }}</h2>
        </div>

        <div
          v-if="activeDayData.division"
          class="day-division"
          :style="{ '--dc': `var(--${activeDayData.color})` }"
        >
          <div class="dd-row">
            <b>🏋️ DIVISÃO</b>
            <span class="dd-div">{{ activeDayData.division }}</span>
          </div>
          <div class="dd-row">
            <b>MÚSCULOS</b>
            <span>{{ activeDayData.muscles }}</span>
          </div>
        </div>

        <div class="progress-wrap">
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: dayProgress.pct + '%' }"></div>
          </div>
          <div class="progress-label">{{ dayProgress.done }}/{{ dayProgress.total }} séries</div>
        </div>

        <div v-if="activeDayData.note" class="note">{{ activeDayData.note }}</div>
        <div
          v-if="/perna|legs|quadríceps/i.test(activeDayData.title)"
          class="note"
          style="border-color: var(--qua); color: var(--ink-dim)"
        >
          ⚠️ Joelhos e lombar: mantenha o alinhamento de joelho com as pontas dos pés e amplitude segura sem retroversão pélvica.
        </div>

        <div v-for="(g, gi) in activeDayData.groups" :key="gi" class="group">
          <div class="group-head">
            <h3>{{ g.name }}</h3>
            <span v-if="g.total">{{ g.total }}</span>
          </div>

          <template v-if="g.split">
            <div class="split-bar">
              <div v-for="(sp, si) in g.split" :key="si" :style="splitWidthStyle(sp)"></div>
            </div>
            <div class="split-legend">
              <span v-for="(sp, si) in g.split" :key="si">
                <i :style="{ background: `var(--${sp[1]})` }"></i>{{ sp[0] }} {{ sp[2] }}%
              </span>
            </div>
          </template>

          <ExerciseCard
            v-for="(ex, ei) in g.exercises"
            :key="`${store.currentPlan}-${effectiveDayKey}-${gi}-${ei}`"
            :plan-key="store.currentPlan"
            :day-key="effectiveDayKey"
            :gi="gi"
            :ei="ei"
            :ex="ex"
          />
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            class="flex-1 cursor-pointer rounded-xl px-4 py-3 text-xs font-extrabold transition"
            :class="
              dayProgress.done > 0
                ? 'bg-emerald-500 text-emerald-950 shadow-md hover:bg-emerald-400'
                : 'border border-[var(--line)] bg-[var(--card2)] text-[var(--ink)] hover:border-[var(--ink-faint)]'
            "
            @click="store.openModal('workout-finish')"
          >
            🏁 Finalizar Treino de Hoje ({{ dayProgress.pct }}%)
          </button>
          <button
            class="reset-btn !m-0"
            type="button"
            @click="store.resetDay(store.currentPlan, effectiveDayKey)"
          >
            Desmarcar tudo do dia
          </button>
        </div>
      </div>
    </main>
  </div>
</template>
