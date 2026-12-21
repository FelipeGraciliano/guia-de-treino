<script setup lang="ts">
import { useDietStore } from '../stores/dietStore';
import { useCoachStore } from '../stores/coachStore';
import CoachChatPanel from '../components/CoachChatPanel.vue';

const diet = useDietStore();
const coach = useCoachStore();
</script>

<template>
  <main class="mx-auto max-w-[920px] space-y-3.5 px-4 pt-4">
    <!-- Status Ao Vivo lido pelo Coach -->
    <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
        <div class="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
          🏋️ CONTEXTO DO TREINO LIDO AGORA
        </div>
        <div class="mt-0.5 truncate text-sm font-extrabold text-[var(--ink)]">
          {{ coach.liveWorkout.planLabel }} · {{ coach.liveWorkout.dayLabel }}
        </div>
        <div class="mt-0.5 truncate text-[11.5px] text-[var(--ink-dim)]">
          {{ coach.liveWorkout.dayTitle }} ({{ coach.liveWorkout.doneSets }}/{{ coach.liveWorkout.totalSets }} séries hoje)
        </div>
      </div>

      <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
        <div class="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
          🥗 CONTEXTO DA DIETA LIDO AGORA
        </div>
        <div class="mt-0.5 text-sm font-extrabold text-[var(--ink)]">
          {{ diet.dayTotals.kcal }} / {{ diet.targetCals }} kcal · Prot {{ diet.dayTotals.protein }}/{{ diet.protGrams }}g
        </div>
        <div class="mt-0.5 text-[11.5px] text-[var(--ink-dim)]">
          Saldo 7 dias:
          <b :class="diet.weeklyOverview.accumulatedBalance <= 0 ? 'text-emerald-400' : 'text-red-400'">
            {{ diet.weeklyOverview.accumulatedBalance > 0 ? '+' : '' }}{{ diet.weeklyOverview.accumulatedBalance }} kcal
          </b>
          · Peso: {{ diet.w }} kg
        </div>
      </div>
    </div>

    <CoachChatPanel />
  </main>
</template>
