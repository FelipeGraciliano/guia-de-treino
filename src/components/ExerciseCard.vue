<script setup lang="ts">
import { computed, ref } from 'vue';
import type { DayKey, Exercise } from '../types/workout';
import { useAppStore } from '../stores/appStore';
import { findMindMap } from '../data/mindMaps';
import {
  exId,
  getExerciseDetails,
  googleGifUrl,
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
    </span>

    <div class="sets-row">
      <div
        v-for="si in setsCount"
        :key="si"
        class="set-dot"
        :class="{ checked: checkedSets[si - 1] }"
        @click="store.toggleSet(planKey, dayKey, gi, ei, si - 1, setsCount)"
      >
        {{ si }}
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
