<script setup lang="ts">
import { computed, ref } from 'vue';
import type { DayKey, Exercise } from '../types/workout';
import { useAppStore } from '../stores/appStore';
import { useRestTimerStore } from '../stores/restTimerStore';
import { findMindMap } from '../data/mindMaps';
import {
  computeOverloadStats,
  exId,
  getExerciseDetails,
  googleGifUrl,
  isAnchorExercise,
  recommendedRestForExercise,
  setsCountFromScheme,
  todayStr,
  youtubeUrl
} from '../utils/exerciseHelpers';

const props = defineProps<{
  planKey: string;
  dayKey: DayKey;
  gi: number;
  ei: number;
  ex: Exercise;
}>();

const store = useAppStore();
const restTimer = useRestTimerStore();
const swapOpen = ref(false);
const historyOpen = ref(false);

const id = computed(() => exId(props.planKey, props.dayKey, props.gi, props.ei));
const setsCount = computed(() => setsCountFromScheme(props.ex.scheme));
const variantNames = computed(() => [props.ex.name, ...(props.ex.alts || [])]);

const activeVariant = computed(() => {
  const saved = store.progress.selectedVariant[id.value] || 0;
  return variantNames.value[saved] ? saved : 0;
});

const currentName = computed(() => variantNames.value[activeVariant.value]);
const currentDetails = computed(() => getExerciseDetails(currentName.value, props.ex));
const mindMap = computed(() => findMindMap(currentName.value));

const checkedSets = computed<boolean[]>(() => {
  const saved = store.progress.checks[id.value];
  const today = todayStr();
  if (saved && saved.date === today && Array.isArray(saved.sets)) {
    return Array.from({ length: setsCount.value }, (_, i) => Boolean(saved.sets[i]));
  }
  return Array.from({ length: setsCount.value }, () => false);
});

const isDone = computed(() => checkedSets.value.filter(Boolean).length === setsCount.value);
const historyList = computed(() => (store.progress.history[id.value] || []).slice(0, 5));

const todayLogs = computed(() =>
  Array.from({ length: setsCount.value }, (_, si) =>
    store.getLog(props.planKey, props.dayKey, props.gi, props.ei, si)
  )
);

const overload = computed(() =>
  computeOverloadStats(
    store.progress.history[id.value] || [],
    currentName.value,
    todayLogs.value,
    props.ex.scheme
  )
);

const isAnchor = computed(() => isAnchorExercise(props.ex, props.gi, props.ei));

const restRec = computed(() =>
  recommendedRestForExercise(currentName.value, props.ex.scheme, props.ex.advanced, isAnchor.value)
);

const isTimerHere = computed(
  () =>
    restTimer.activeExerciseId === id.value &&
    (restTimer.isRunning || restTimer.remainingSeconds > 0 || restTimer.isFinished)
);

function handleToggleSet(si: number) {
  const checked = store.toggleSet(
    props.planKey,
    props.dayKey,
    props.gi,
    props.ei,
    si,
    setsCount.value
  );
  if (checked) {
    restTimer.onSetChecked(currentName.value, restRec.value.seconds, id.value);
  }
}

function onWeightInput(si: number, event: Event) {
  const val = (event.target as HTMLInputElement).value.trim();
  store.saveSetLog(props.planKey, props.dayKey, props.gi, props.ei, si, 'weight', val);
}

function onRepsInput(si: number, event: Event) {
  const val = (event.target as HTMLInputElement).value.trim();
  store.saveSetLog(props.planKey, props.dayKey, props.gi, props.ei, si, 'reps', val);
}
</script>

<template>
  <div class="ex-card" :class="{ done: isDone }" :id="'card-' + id">
    <div class="ex-top">
      <div>
        <p class="ex-name">
          <template v-if="activeVariant > 0">🔁 </template>{{ currentName }}
          <button
            v-if="isAnchor"
            type="button"
            class="adv-tag-btn ml-1 !border-amber-400/45 !bg-amber-500/15 !text-amber-300"
            title="Exercício Âncora (fixo 8 semanas para subir carga)"
            @click.stop="store.openModal('tech-detail', 'âncora')"
          >
            📌 Âncora 8 sem
          </button>
          <button
            v-if="ex.advanced"
            type="button"
            class="adv-tag-btn ml-1"
            title="Toque para entender esta técnica"
            @click.stop="store.openModal('tech-detail', ex.advanced)"
          >
            {{ ex.advanced }} ℹ️
          </button>
        </p>
        <div class="ex-target-pill">🎯 {{ currentDetails.target }}</div>
      </div>
      <div class="ex-scheme">{{ ex.scheme }}</div>
    </div>

    <span class="howto-links">
      <a class="howto-link" :href="youtubeUrl(currentName)" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        Ver vídeo
      </a>
      <a class="howto-link" :href="googleGifUrl(currentName)" target="_blank" rel="noopener">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        Ver GIF
      </a>
      <button
        v-if="mindMap"
        type="button"
        class="howto-link mm-open-btn"
        title="Ver mapa mental de cinesiologia"
        @click.prevent="store.openMindMap(mindMap.id)"
      >
        🧠 Mapa mental
      </button>
      <button
        type="button"
        class="howto-link"
        title="Iniciar cronômetro de descanso recomendado"
        @click.prevent="restTimer.start(restRec.seconds, currentName, id)"
      >
        ⏱️ {{ restRec.seconds }}s
      </button>
    </span>

    <div
      v-if="overload.hasPrevious || overload.isPR"
      class="mt-2.5 space-y-1.5 rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2.5 py-2 text-[11px]"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">
          <span
            v-if="overload.isPR"
            class="rounded-md bg-amber-400/20 px-2 py-0.5 font-extrabold text-amber-300"
          >
            🏆 Novo PR! (+{{ overload.prDeltaKg }}kg)
          </span>
          <span v-if="overload.hasPrevious" class="text-[var(--ink-dim)]">
            📌 Última ({{ overload.lastDate }}): <b class="text-[var(--ink)]">{{ overload.lastSummary }}</b>
          </span>
          <span
            v-if="overload.bestPrevWeight > 0 && !overload.isPR"
            class="text-[var(--ink-faint)]"
          >
            · Recorde: {{ overload.bestPrevWeight }}kg
          </span>
        </div>
        <div v-if="overload.hasPrevious" class="flex flex-wrap items-center gap-1">
          <button
            v-if="overload.suggestedWeightKg && !overload.isPR"
            type="button"
            class="cursor-pointer rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-extrabold text-emerald-300 hover:bg-emerald-500/25"
            @click="
              store.applyPreviousSets(
                planKey,
                dayKey,
                gi,
                ei,
                currentName,
                setsCount,
                overload.suggestedWeightKg
              )
            "
          >
            📈 {{ overload.suggestedWeightKg }}kg
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-blue-500/35 bg-blue-500/15 px-2 py-0.5 text-[10.5px] font-bold text-blue-300 hover:bg-blue-500/25"
            @click="store.applyPreviousSets(planKey, dayKey, gi, ei, currentName, setsCount)"
          >
            ↺ Repetir cargas
          </button>
        </div>
      </div>

      <div
        v-if="overload.targetSuggestionText && !overload.isPR"
        class="text-[10.5px] font-semibold"
        :class="overload.suggestedWeightKg ? 'text-emerald-400' : 'text-[var(--ink-dim)]'"
      >
        {{ overload.targetSuggestionText }}
      </div>
    </div>

    <div class="sets-row">
      <div
        v-for="si in setsCount"
        :key="si"
        class="set-dot"
        :class="{ checked: checkedSets[si - 1] }"
        @click="handleToggleSet(si - 1)"
      >
        {{ si }}
      </div>
    </div>

    <!-- Cronômetro / Recomendação de descanso entre séries -->
    <div
      class="mt-2.5 rounded-xl border px-3 py-2 transition-all"
      :class="
        isTimerHere
          ? restTimer.isFinished
            ? 'border-emerald-400/70 bg-emerald-500/15'
            : 'border-blue-500/50 bg-blue-500/10'
          : 'border-[var(--line)] bg-[var(--card2)]'
      "
    >
      <template v-if="isTimerHere">
        <div class="mb-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/25">
          <div
            class="h-full rounded-full transition-all duration-200"
            :style="{
              width: (restTimer.isFinished ? 100 : restTimer.progressPct) + '%',
              background: restTimer.isFinished ? '#34d399' : restTimer.isRunning ? '#3b82f6' : '#eab308'
            }"
          ></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="font-['Bebas_Neue'] text-2xl leading-none tracking-wider text-[var(--ink)]">
              {{ restTimer.formattedTime }}
            </span>
            <span
              v-if="restTimer.isFinished"
              class="animate-pulse rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-extrabold text-emerald-950"
            >
              🔔 HORA DA PRÓXIMA SÉRIE!
            </span>
            <span v-else class="text-[11px] font-semibold text-blue-300">
              {{ restTimer.isRunning ? 'Descansando entre séries…' : 'Pausado' }}
            </span>
          </div>

          <div class="flex items-center gap-1">
            <button
              type="button"
              class="cursor-pointer rounded-md border border-[var(--line)] bg-[var(--card)] px-2 py-1 text-[10.5px] font-bold text-[var(--ink)]"
              @click="restTimer.addTime(-15)"
            >
              -15s
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-md border border-[var(--line)] bg-[var(--card)] px-2 py-1 text-[10.5px] font-bold text-[var(--ink)]"
              @click="restTimer.addTime(15)"
            >
              +15s
            </button>
            <button
              v-if="restTimer.isRunning"
              type="button"
              class="cursor-pointer rounded-md bg-amber-400 px-2 py-1 text-[10.5px] font-extrabold text-amber-950"
              @click="restTimer.pause()"
            >
              ⏸
            </button>
            <button
              v-else-if="restTimer.remainingSeconds > 0"
              type="button"
              class="cursor-pointer rounded-md bg-blue-500 px-2 py-1 text-[10.5px] font-extrabold text-white"
              @click="restTimer.resume()"
            >
              ▶
            </button>
            <button
              v-else
              type="button"
              class="cursor-pointer rounded-md bg-emerald-500 px-2 py-1 text-[10.5px] font-extrabold text-emerald-950"
              @click="restTimer.start(restRec.seconds, currentName, id)"
            >
              ↻ {{ restRec.seconds }}s
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-md px-1.5 py-1 text-[10.5px] font-bold text-[var(--ink-dim)] hover:text-[var(--ink)]"
              title="Zerar cronômetro"
              @click="restTimer.closePanel()"
            >
              ✕
            </button>
          </div>
        </div>
      </template>

      <div v-else class="flex flex-wrap items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-[11px] font-bold text-[var(--ink)]">
            ⏱️ Descanso ideal entre séries: <span class="text-emerald-400">{{ restRec.label }}</span>
          </div>
          <div class="text-[10px] text-[var(--ink-faint)]">{{ restRec.reason }}</div>
        </div>
        <button
          type="button"
          class="shrink-0 cursor-pointer rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-extrabold text-emerald-300 hover:bg-emerald-500/25"
          @click="restTimer.start(restRec.seconds, currentName, id)"
        >
          ▶ Iniciar {{ restRec.seconds }}s
        </button>
      </div>
    </div>

    <div class="set-log">
      <span class="set-log-head">Série</span>
      <span class="set-log-head">Carga (kg)</span>
      <span class="set-log-head">Reps</span>
      <template v-for="si in setsCount" :key="'log-' + si">
        <span class="set-num">{{ si }}</span>
        <input
          inputmode="decimal"
          type="text"
          placeholder="—"
          :value="store.getLog(planKey, dayKey, gi, ei, si - 1).weight"
          @input="onWeightInput(si - 1, $event)"
        />
        <input
          inputmode="numeric"
          type="text"
          placeholder="—"
          :value="store.getLog(planKey, dayKey, gi, ei, si - 1).reps"
          @input="onRepsInput(si - 1, $event)"
        />
      </template>
    </div>

    <button class="summary-btn history-btn" type="button" @click="historyOpen = !historyOpen">
      📈 Histórico de Cargas
    </button>
    <div class="history-panel" :class="{ show: historyOpen }">
      <div class="history-title">Histórico do exercício</div>
      <div v-if="!historyList.length" class="history-empty">
        Ainda não há histórico registrado para este exercício. Marque as séries e cargas para acompanhar a evolução.
      </div>
      <div v-for="(h, hi) in historyList" v-else :key="hi" class="history-item">
        <b>{{ h.date }} · {{ h.exercise }}</b>
        <span>
          {{
            h.sets
              .map(
                (x) =>
                  `S${x.set}: ${x.weight !== '' ? x.weight + ' kg' : '—'} × ${x.reps !== '' ? x.reps : '—'}${x.done ? ' ✓' : ''}`
              )
              .join(' · ')
          }}
        </span>
      </div>
    </div>

    <div class="ex-how-box">
      <div class="ex-how-head">
        <span>📐 Como Executar com Perfeição</span>
        <span class="text-[10px] opacity-85">Cadência 2-0-2 / Controle</span>
      </div>
      <div class="ex-how-text">{{ currentDetails.how }}</div>
    </div>

    <template v-if="ex.alts && ex.alts.length">
      <button class="ex-swap" type="button" @click="swapOpen = !swapOpen">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
        <span class="swap-label">
          {{
            activeVariant > 0
              ? 'Trocar variação (fazendo substituto)'
              : 'Não tem o equipamento? (3 Opções de substituição)'
          }}
        </span>
      </button>
      <div class="alt-row" :class="{ open: swapOpen }">
        <button
          v-for="(v, vi) in variantNames"
          :key="v"
          type="button"
          class="variant-pick"
          :class="{ picked: vi === activeVariant }"
          @click="store.selectVariant(planKey, dayKey, gi, ei, vi)"
        >
          <span class="vp-check">{{ vi === activeVariant ? '●' : '○' }}</span>
          <span class="vp-label">
            <span class="alt-badge-equip">{{ vi === 0 ? 'Padrão' : `Opção ${vi}` }}</span>{{ v }}
          </span>
        </button>
      </div>
    </template>
  </div>
</template>
