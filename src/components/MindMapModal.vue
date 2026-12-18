<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import type { MindMapView } from '../types/workout';
import { useAppStore } from '../stores/appStore';
import {
  DAY_LABEL,
  PATTERN_META,
  VIEW_NAME,
  computeSyncedDays,
  photoPaths
} from '../data/mindMaps';
import { renderMindMapSvg } from '../data/mindMapSvg';

const store = useAppStore();

const m = computed(() => store.activeMindMap);
const syncedMap = computed(() => computeSyncedDays(store.currentPlan));
const mapDays = computed(() => (m.value ? syncedMap.value[m.value.id] || { days: [], altDays: [] } : { days: [], altDays: [] }));

const curView = ref<MindMapView>('side');
const curMode = ref<'good' | 'bad'>('good');
const visual = ref<'photo' | 'svg'>('photo');
const isPaused = ref(false);
const isSlow = ref(false);
const photoFrame = ref<0 | 1>(0);
const modalBodyRef = ref<HTMLElement | null>(null);

let loopTimer: ReturnType<typeof setInterval> | null = null;

function stopLoop() {
  if (loopTimer) {
    clearInterval(loopTimer);
    loopTimer = null;
  }
}

function startLoop() {
  stopLoop();
  if (!m.value || visual.value !== 'photo' || store.splitPhotoMode || isPaused.value) return;
  const delay = isSlow.value ? 2200 : 1200;
  loopTimer = setInterval(() => {
    photoFrame.value = photoFrame.value === 0 ? 1 : 0;
  }, delay);
}

watch(m, (next) => {
  if (!next) {
    stopLoop();
    document.body.classList.remove('mm-lock');
    return;
  }
  const meta = PATTERN_META[next.pattern] || { views: ['side'], amp: '', bad: '' };
  curView.value = meta.views[0] || 'side';
  curMode.value = 'good';
  visual.value = photoPaths(next) ? 'photo' : 'svg';
  isPaused.value = false;
  isSlow.value = false;
  photoFrame.value = 0;
  document.body.classList.add('mm-lock');
  if (modalBodyRef.value) modalBodyRef.value.scrollTop = 0;
  startLoop();
});

watch([visual, isPaused, isSlow, () => store.splitPhotoMode], () => {
  photoFrame.value = 0;
  startLoop();
});

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && m.value) store.closeMindMap();
}
onMounted(() => document.addEventListener('keydown', onKeydown));
onUnmounted(() => {
  stopLoop();
  document.removeEventListener('keydown', onKeydown);
  document.body.classList.remove('mm-lock');
});

const imgs = computed(() => (m.value ? photoPaths(m.value) : null));
const meta = computed(() =>
  m.value ? PATTERN_META[m.value.pattern] || { views: ['side' as MindMapView], amp: '', bad: '' } : { views: ['side' as MindMapView], amp: '', bad: '' }
);
const hasAltView = computed(() => meta.value.views.length > 1);
const hideLoopCtls = computed(() => visual.value === 'photo' && store.splitPhotoMode);

const svgHtml = computed(() =>
  m.value && visual.value === 'svg' ? renderMindMapSvg(m.value, curView.value, curMode.value) : ''
);

const captionInfo = computed(() => {
  const vLabel = VIEW_NAME[curView.value] || 'Lateral';
  if (curMode.value === 'bad') {
    return {
      prefix: `❌ O que NÃO fazer (${vLabel}):`,
      text: meta.value.bad || m.value?.errors[0] || ''
    };
  }
  if (visual.value === 'photo') {
    return {
      prefix: '✅ Execução Real & Amplitude:',
      text: meta.value.amp || m.value?.tip || ''
    };
  }
  return {
    prefix: `✅ Amplitude & Ângulo (${vLabel}):`,
    text: meta.value.amp || m.value?.tip || ''
  };
});

function toggleSplit() {
  store.setSplitPhotoMode(!store.splitPhotoMode);
}

function toggleVisual() {
  visual.value = visual.value === 'photo' ? 'svg' : 'photo';
  if (visual.value === 'photo') curMode.value = 'good';
}

function cycleView() {
  const views = meta.value.views;
  const idx = views.indexOf(curView.value);
  curView.value = views[(idx + 1) % views.length];
}

function toggleErrorMode() {
  const nextMode = curMode.value === 'bad' ? 'good' : 'bad';
  curMode.value = nextMode;
  if (nextMode === 'bad') {
    visual.value = 'svg';
  } else if (imgs.value) {
    visual.value = 'photo';
  }
}
</script>

<template>
  <div
    class="mm-overlay"
    :class="{ active: Boolean(m) }"
    :aria-hidden="!m"
    @click.self="store.closeMindMap()"
  >
    <div v-if="m" class="mm-modal" role="dialog" aria-modal="true" aria-labelledby="mmModalTitle">
      <div class="mm-modal-head">
        <span class="mm-badge">🧠 Mapa mental</span>
        <h3 id="mmModalTitle">{{ m.name }}</h3>
        <button type="button" class="mm-close" aria-label="Fechar" @click="store.closeMindMap()">
          ✕ Fechar
        </button>
      </div>

      <div ref="modalBodyRef" class="mm-modal-body">
        <div class="mm-detail">
          <div class="mm-stage" :class="{ 'mm-paused': isPaused, 'mm-slow': isSlow }">
            <!-- Fotos Reais (Crossfade ou Lado a Lado) -->
            <template v-if="visual === 'photo' && imgs">
              <div v-if="store.splitPhotoMode" class="mm-photo-split">
                <div class="mm-photo-card">
                  <img :src="imgs[0]" :alt="`${m.name} — Posição Inicial`" />
                  <span class="mm-photo-step">1 · Início</span>
                </div>
                <div class="mm-photo-card">
                  <img :src="imgs[1]" :alt="`${m.name} — Contração`" />
                  <span class="mm-photo-step">2 · Execução</span>
                </div>
              </div>
              <div v-else class="mm-photo-box" :class="{ 'is-p2': photoFrame === 1 }">
                <img class="mm-photo-img mm-photo-a" :src="imgs[0]" :alt="`${m.name} — Posição Inicial`" />
                <img class="mm-photo-img mm-photo-b" :src="imgs[1]" :alt="`${m.name} — Execução`" />
                <span class="mm-photo-pill" :class="{ 'is-p2': photoFrame === 1 }">
                  {{ photoFrame === 1 ? '2 · Execução' : '1 · Início' }}
                </span>
              </div>
            </template>

            <!-- Diagrama SVG Opcional / Modo Erro -->
            <div v-else v-html="svgHtml"></div>

            <!-- Controles do Palco -->
            <div class="mm-stage-bar">
              <button
                v-show="!hideLoopCtls"
                type="button"
                class="mm-ctl"
                @click="isPaused = !isPaused"
              >
                {{ isPaused ? '▶ Retomar' : '⏸ Pausar' }}
              </button>
              <button
                v-show="!hideLoopCtls"
                type="button"
                class="mm-ctl"
                @click="isSlow = !isSlow"
              >
                {{ isSlow ? '🐇 Normal' : '🐢 Lento' }}
              </button>
              <button
                v-if="imgs"
                v-show="visual === 'photo'"
                type="button"
                class="mm-ctl mm-ctl-view"
                @click="toggleSplit"
              >
                {{ store.splitPhotoMode ? '🎬 Animado' : '🖼️ Lado a Lado' }}
              </button>
              <button v-if="imgs" type="button" class="mm-ctl" @click="toggleVisual">
                {{ visual === 'photo' ? '📐 Diagrama' : '📸 Foto Real' }}
              </button>
              <button
                v-if="hasAltView"
                v-show="visual === 'svg'"
                type="button"
                class="mm-ctl mm-ctl-view"
                @click="cycleView"
              >
                👁️ {{ VIEW_NAME[curView].split(' ')[0] }} ↻
              </button>
              <button
                type="button"
                class="mm-ctl mm-ctl-mode"
                :class="{ active: curMode === 'bad' }"
                @click="toggleErrorMode"
              >
                {{ curMode === 'bad' ? '✅ Ver correto' : '⚠️ Ver erro' }}
              </button>
              <span v-show="visual === 'svg'" class="mm-legend">
                <i class="mm-dot mm-dot-p"></i>Primário
                <i class="mm-dot mm-dot-s"></i>Secundário
              </span>
            </div>

            <div class="mm-stage-caption" :class="{ bad: curMode === 'bad' }">
              <b>{{ captionInfo.prefix }}</b> {{ captionInfo.text }}
            </div>
          </div>

          <p class="mm-meta">
            <template v-if="mapDays.days.length">
              <span v-for="d in mapDays.days" :key="d" class="mm-day" :class="`mm-day-${d}`">
                {{ DAY_LABEL[d] || d }}
              </span>
            </template>
            <template v-else-if="mapDays.altDays.length">
              <span v-for="d in mapDays.altDays" :key="d" class="mm-day mm-day-alt">
                Substituto ({{ DAY_LABEL[d] || d }})
              </span>
            </template>
            <span v-else class="mm-day mm-day-alt">Biblioteca completa</span>
            <span class="mm-group">{{ m.group }}</span>
          </p>

          <div class="mm-grid2">
            <section class="mm-sec mm-sec-primary">
              <h4>🔴 Músculos primários</h4>
              <ul>
                <li v-for="(item, i) in m.primary" :key="i">{{ item }}</li>
              </ul>
            </section>
            <section class="mm-sec mm-sec-secondary">
              <h4>🟠 Músculos secundários</h4>
              <ul>
                <li v-for="(item, i) in m.secondary" :key="i">{{ item }}</li>
              </ul>
            </section>
            <section class="mm-sec mm-sec-stab">
              <h4>🟢 Estabilizadores</h4>
              <ul>
                <li v-for="(item, i) in m.stabilizers" :key="i">{{ item }}</li>
              </ul>
            </section>
            <section class="mm-sec mm-sec-joint">
              <h4>🦴 Movimento articular</h4>
              <p>{{ m.joint }}</p>
              <p class="mm-plane">Plano anatômico: <b>{{ m.plane }}</b></p>
            </section>
          </div>

          <section class="mm-sec mm-sec-steps">
            <h4>📐 Execução passo a passo</h4>
            <ol>
              <li v-for="(st, i) in m.steps" :key="i">{{ st }}</li>
            </ol>
          </section>
          <section class="mm-sec mm-sec-errors">
            <h4>⚠️ Erros comuns</h4>
            <ul>
              <li v-for="(err, i) in m.errors" :key="i">{{ err }}</li>
            </ul>
          </section>
          <section class="mm-sec mm-sec-tip">
            <h4>💡 Dica de ouro</h4>
            <p>{{ m.tip }}</p>
          </section>
          <section class="mm-sec mm-sec-change">
            <h4>🔀 O que muda se...</h4>
            <p>{{ m.change }}</p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
