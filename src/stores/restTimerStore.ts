import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';

const TIMER_PREFS_KEY = 'rest_timer_prefs';

interface RestTimerPrefs {
  defaultSeconds: number;
  autoStartOnSet: boolean;
  soundEnabled: boolean;
  useSmartRest: boolean;
  keepScreenAwake: boolean;
}

function loadPrefs(): RestTimerPrefs {
  const defaults: RestTimerPrefs = {
    defaultSeconds: 90,
    autoStartOnSet: true,
    soundEnabled: true,
    useSmartRest: true,
    keepScreenAwake: true
  };
  try {
    const raw = localStorage.getItem(TIMER_PREFS_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return defaults;
}

export const useRestTimerStore = defineStore('restTimer', () => {
  const prefs = ref<RestTimerPrefs>(loadPrefs());

  watch(
    prefs,
    (val) => {
      try {
        localStorage.setItem(TIMER_PREFS_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  const panelOpen = ref(false);
  const totalSeconds = ref(prefs.value.defaultSeconds);
  const remainingSeconds = ref(0);
  const isRunning = ref(false);
  const isFinished = ref(false);
  const activeExerciseName = ref('');
  const activeExerciseId = ref('');

  let endTimestamp = 0;
  let tickInterval: ReturnType<typeof setInterval> | null = null;
  let audioCtx: AudioContext | null = null;
  let wakeLock: { release?: () => Promise<void> } | null = null;

  async function requestWakeLock() {
    if (!prefs.value.keepScreenAwake) return;
    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (type: 'screen') => Promise<{ release?: () => Promise<void> }> };
      };
      if (nav.wakeLock && !wakeLock) {
        wakeLock = await nav.wakeLock.request('screen');
      }
    } catch {
      /* ignore unsupported or blocked */
    }
  }

  function releaseWakeLock() {
    try {
      if (wakeLock?.release) {
        wakeLock.release().catch(() => {});
      }
    } catch {
      /* ignore */
    }
    wakeLock = null;
  }

  function ensureAudioCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playAlertFeedback() {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([200, 90, 200, 90, 260]);
      }
    } catch {
      /* ignore */
    }

    if (!prefs.value.soundEnabled) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.22].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 784 : 1046.5, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.19);
      });
    } catch {
      /* ignore */
    }
  }

  function clearTick() {
    if (tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
  }

  function syncTick() {
    if (!isRunning.value) return;
    const left = Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000));
    remainingSeconds.value = left;
    if (left <= 0) {
      clearTick();
      isRunning.value = false;
      isFinished.value = true;
      releaseWakeLock();
      playAlertFeedback();
    } else if (prefs.value.keepScreenAwake && !document.hidden && !wakeLock) {
      requestWakeLock();
    }
  }

  function start(seconds?: number, exerciseName?: string, exerciseId?: string) {
    ensureAudioCtx();
    const dur = Math.max(10, seconds ?? prefs.value.defaultSeconds);
    clearTick();
    totalSeconds.value = dur;
    remainingSeconds.value = dur;
    isRunning.value = true;
    isFinished.value = false;
    panelOpen.value = true;
    if (exerciseName !== undefined) activeExerciseName.value = exerciseName;
    if (exerciseId !== undefined) activeExerciseId.value = exerciseId;
    endTimestamp = Date.now() + dur * 1000;
    requestWakeLock();
    tickInterval = setInterval(syncTick, 250);
  }

  function onSetChecked(exerciseName: string, recommendedSeconds?: number, exerciseId?: string) {
    ensureAudioCtx();
    if (!prefs.value.autoStartOnSet) return;
    const dur =
      prefs.value.useSmartRest && recommendedSeconds
        ? recommendedSeconds
        : prefs.value.defaultSeconds;
    start(dur, exerciseName, exerciseId);
  }

  function pause() {
    if (!isRunning.value) return;
    syncTick();
    clearTick();
    isRunning.value = false;
    releaseWakeLock();
  }

  function resume() {
    if (isRunning.value || remainingSeconds.value <= 0) return;
    ensureAudioCtx();
    endTimestamp = Date.now() + remainingSeconds.value * 1000;
    isRunning.value = true;
    isFinished.value = false;
    clearTick();
    requestWakeLock();
    tickInterval = setInterval(syncTick, 250);
  }

  function addTime(deltaSeconds: number) {
    if (!isRunning.value && remainingSeconds.value <= 0) {
      const next = Math.max(10, prefs.value.defaultSeconds + deltaSeconds);
      start(next, activeExerciseName.value);
      return;
    }
    const next = Math.max(5, remainingSeconds.value + deltaSeconds);
    remainingSeconds.value = next;
    totalSeconds.value = Math.max(totalSeconds.value, next);
    if (isRunning.value) {
      endTimestamp = Date.now() + next * 1000;
    }
  }

  function stop() {
    clearTick();
    isRunning.value = false;
    isFinished.value = false;
    remainingSeconds.value = 0;
    releaseWakeLock();
  }

  function dismissFinished() {
    isFinished.value = false;
  }

  function closePanel() {
    stop();
    panelOpen.value = false;
    activeExerciseId.value = '';
  }

  function setDefaultSeconds(sec: number) {
    prefs.value.defaultSeconds = sec;
    if (isRunning.value || isFinished.value) {
      start(sec, activeExerciseName.value);
    }
  }

  const formattedTime = computed(() => {
    const val = isRunning.value || remainingSeconds.value > 0 ? remainingSeconds.value : isFinished.value ? 0 : prefs.value.defaultSeconds;
    const m = Math.floor(val / 60);
    const s = val % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  });

  const progressPct = computed(() => {
    if (!totalSeconds.value) return 0;
    return Math.min(100, Math.max(0, Math.round((remainingSeconds.value / totalSeconds.value) * 100)));
  });

  return {
    prefs,
    panelOpen,
    totalSeconds,
    remainingSeconds,
    isRunning,
    isFinished,
    activeExerciseName,
    activeExerciseId,
    formattedTime,
    progressPct,
    start,
    onSetChecked,
    pause,
    resume,
    addTime,
    stop,
    dismissFinished,
    closePanel,
    setDefaultSeconds,
    syncTick
  };
});
