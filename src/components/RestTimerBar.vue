<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useRestTimerStore } from '../stores/restTimerStore';

const route = useRoute();
const timer = useRestTimerStore();
const presets = [60, 90, 120, 150];

const isExpanded = computed(
  () => timer.panelOpen || timer.isRunning || timer.isFinished || timer.remainingSeconds > 0
);

function onVisibilityChange() {
  if (!document.hidden) timer.syncTick();
}

onMounted(() => document.addEventListener('visibilitychange', onVisibilityChange));
onUnmounted(() => document.removeEventListener('visibilitychange', onVisibilityChange));
</script>

<template>
  <!-- Botão flutuante discreto quando recolhido na tela de Treinos -->
  <button
    v-if="!isExpanded && route.name === 'treinos'"
    type="button"
    class="fixed bottom-4 left-4 z-[900] flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-2 text-xs font-extrabold text-[var(--ink)] shadow-lg backdrop-blur-md transition hover:scale-105"
    title="Abrir cronômetro de descanso"
    @click="timer.panelOpen = true"
  >
    <span>⏱️</span>
    <span>{{ timer.prefs.defaultSeconds }}s</span>
  </button>

  <!-- Barra Flutuante de Descanso -->
  <div
    v-if="isExpanded"
    class="fixed bottom-3 left-1/2 z-[950] w-[calc(100%-20px)] max-w-[520px] -translate-x-1/2 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl transition-all"
    :class="
      timer.isFinished
        ? 'border-emerald-400 bg-emerald-950/95 text-emerald-50 ring-2 ring-emerald-400/50'
        : 'border-[var(--line)] bg-[var(--card)]/95 text-[var(--ink)]'
    "
  >
    <!-- Barra de progresso no topo -->
    <div class="mb-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/25">
      <div
        class="h-full rounded-full transition-all duration-200"
        :style="{
          width: (timer.isFinished ? 100 : timer.progressPct) + '%',
          background: timer.isFinished ? '#34d399' : timer.isRunning ? '#3b82f6' : '#eab308'
        }"
      ></div>
    </div>

    <div class="flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="flex items-center gap-2">
          <span class="font-['Bebas_Neue'] text-3xl leading-none tracking-wider">
            {{ timer.formattedTime }}
          </span>
          <span
            v-if="timer.isFinished"
            class="animate-pulse rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-950"
          >
            🔔 PRONTO! PRÓXIMA SÉRIE
          </span>
          <span
            v-else-if="timer.isRunning"
            class="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10.5px] font-bold text-blue-400"
          >
            Descansando
          </span>
          <span
            v-else-if="timer.remainingSeconds > 0"
            class="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10.5px] font-bold text-amber-300"
          >
            Pausado
          </span>
          <span v-else class="text-[11px] font-semibold text-[var(--ink-dim)]">
            Cronômetro pronto
          </span>
        </div>
        <div
          v-if="timer.activeExerciseName"
          class="mt-0.5 truncate text-[11px] text-[var(--ink-dim)]"
        >
          🏋️ {{ timer.activeExerciseName }}
        </div>
      </div>

      <div class="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1.5 text-[11px] font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          title="Diminuir 15 segundos"
          @click="timer.addTime(-15)"
        >
          -15s
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1.5 text-[11px] font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          title="Adicionar 15 segundos"
          @click="timer.addTime(15)"
        >
          +15s
        </button>

        <button
          v-if="timer.isRunning"
          type="button"
          class="cursor-pointer rounded-lg bg-amber-400 px-2.5 py-1.5 text-[11px] font-extrabold text-amber-950"
          @click="timer.pause()"
        >
          ⏸ Pausar
        </button>
        <button
          v-else-if="timer.remainingSeconds > 0"
          type="button"
          class="cursor-pointer rounded-lg bg-blue-500 px-2.5 py-1.5 text-[11px] font-extrabold text-white"
          @click="timer.resume()"
        >
          ▶ Continuar
        </button>
        <button
          v-else
          type="button"
          class="cursor-pointer rounded-lg bg-emerald-500 px-2.5 py-1.5 text-[11px] font-extrabold text-emerald-950"
          @click="timer.start()"
        >
          {{ timer.isFinished ? '↻ Reiniciar' : '▶ Iniciar' }}
        </button>

        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-transparent px-2 py-1.5 text-[11px] font-bold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          title="Fechar cronômetro"
          @click="timer.closePanel()"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- Presets + opções -->
    <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-2">
      <div class="flex flex-wrap items-center gap-1">
        <button
          v-for="sec in presets"
          :key="sec"
          type="button"
          class="cursor-pointer rounded-md border px-2 py-0.5 text-[10.5px] font-bold transition"
          :class="
            timer.prefs.defaultSeconds === sec
              ? 'border-blue-400 bg-blue-500/20 text-blue-300'
              : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
          "
          @click="timer.setDefaultSeconds(sec)"
        >
          {{ sec }}s
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2.5 text-[10.5px] text-[var(--ink-dim)]">
        <label class="flex cursor-pointer items-center gap-1" title="Usa o tempo ideal recomendado de cada exercício automaticamente">
          <input
            v-model="timer.prefs.useSmartRest"
            type="checkbox"
            class="accent-amber-400"
          />
          Tempo ideal
        </label>
        <label class="flex cursor-pointer items-center gap-1" title="Inicia automaticamente ao marcar uma série">
          <input
            v-model="timer.prefs.autoStartOnSet"
            type="checkbox"
            class="accent-blue-500"
          />
          Auto na série
        </label>
        <label class="flex cursor-pointer items-center gap-1" title="Aviso sonoro ao finalizar descanso">
          <input
            v-model="timer.prefs.soundEnabled"
            type="checkbox"
            class="accent-emerald-500"
          />
          Som
        </label>
        <label class="flex cursor-pointer items-center gap-1" title="Impede a tela do celular de apagar enquanto descansa">
          <input
            v-model="timer.prefs.keepScreenAwake"
            type="checkbox"
            class="accent-purple-400"
          />
          Tela acesa
        </label>
      </div>
    </div>
  </div>
</template>
