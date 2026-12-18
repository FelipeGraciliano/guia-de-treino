<script setup lang="ts">
import { computed, ref } from 'vue';
import type { DayKey } from '../types/workout';
import { PLANS, WEEK_NAME, WEEK_ORDER } from '../data/plans';

const props = defineProps<{
  planKey: string;
}>();

const emit = defineEmits<{
  (e: 'jump-day', dayKey: DayKey): void;
}>();

const expanded = ref(false);
const plan = computed(() => PLANS[props.planKey]);

const divisionParts = computed(() => {
  const div = plan.value?.division;
  return div ? div.split(' / ') : [];
});

interface WeekRowItem {
  kind: 'train' | 'rest';
  dayKey?: DayKey;
  label: string;
  division: string;
  muscles: string;
  color?: string;
}

const weekRows = computed<WeekRowItem[]>(() => {
  const p = plan.value;
  if (!p) return [];
  const keys = Object.keys(p.days) as DayKey[];
  if (!keys.length || !keys.every((k) => p.days[k]?.division)) return [];

  const isWeekdayPlan = keys.every((k) => p.days[k]?.label === WEEK_NAME[k]);
  if (isWeekdayPlan) {
    const idx = keys.map((k) => WEEK_ORDER.indexOf(k));
    const min = Math.min(...idx);
    const max = Math.max(...idx);
    const rows: WeekRowItem[] = [];
    for (let i = min; i <= max; i++) {
      const k = WEEK_ORDER[i];
      const d = p.days[k];
      if (d) {
        rows.push({
          kind: 'train',
          dayKey: k,
          label: d.label,
          division: d.division || '',
          muscles: d.muscles || '',
          color: d.color
        });
      } else {
        rows.push({
          kind: 'rest',
          label: WEEK_NAME[k],
          division: 'Descanso',
          muscles: '—'
        });
      }
    }
    return rows;
  }

  return keys.map((k) => {
    const d = p.days[k]!;
    return {
      kind: 'train',
      dayKey: k,
      label: d.label,
      division: d.division || '',
      muscles: d.muscles || '',
      color: d.color
    };
  });
});
</script>

<template>
  <div v-if="plan?.meta" class="strategy-panel show">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="strategy-title text-[16px]">{{ plan.label }}</div>
        <div class="mt-0.5 text-[12px] opacity-75">{{ plan.desc }}</div>
      </div>
      <button
        type="button"
        class="cursor-pointer rounded-[10px] border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--ink)]"
        @click="expanded = !expanded"
      >
        {{ expanded ? '📐 Recolher Estrutura ▴' : '📐 Ver Estrutura & Divisão ▾' }}
      </button>
    </div>

    <div v-show="expanded" class="mt-3">
      <div v-if="divisionParts.length" class="div-card">
        <div class="dc-eyebrow">🏋️ Divisão</div>
        <div class="dc-name">
          <span v-for="(part, i) in divisionParts" :key="i">
            {{ part }}<i v-if="i < divisionParts.length - 1">/</i>
          </span>
        </div>
        <div v-if="plan.divisionMuscles" class="dc-block">
          <b>O QUE É TREINADO</b>
          <span>{{ plan.divisionMuscles }}</span>
        </div>
        <div v-if="plan.divisionDescription" class="dc-block">
          <b>DESCRIÇÃO</b>
          <span>{{ plan.divisionDescription }}</span>
        </div>
      </div>

      <div v-if="weekRows.length" class="week-dist">
        <div class="wd-title">Distribuição semanal <span>· toque num dia para abrir</span></div>
        <template v-for="(row, ri) in weekRows" :key="ri">
          <button
            v-if="row.kind === 'train' && row.dayKey"
            type="button"
            class="week-row"
            :style="{ '--dc': `var(--${row.color})` }"
            @click="emit('jump-day', row.dayKey)"
          >
            <span class="wr-day">{{ row.label }}</span>
            <span class="wr-main">
              <b class="wr-div">{{ row.division }}</b>
              <span class="wr-mus">{{ row.muscles }}</span>
            </span>
            <span class="wr-go">›</span>
          </button>
          <div v-else class="week-row rest">
            <span class="wr-day">{{ row.label }}</span>
            <span class="wr-main">
              <b class="wr-div">{{ row.division }}</b>
              <span class="wr-mus">{{ row.muscles }}</span>
            </span>
          </div>
        </template>
      </div>

      <div class="strategy-grid">
        <div v-for="(val, key) in plan.meta" :key="key" class="strategy-item">
          <b>{{ key }}</b>
          {{ val }}
        </div>
      </div>
    </div>
  </div>
</template>
