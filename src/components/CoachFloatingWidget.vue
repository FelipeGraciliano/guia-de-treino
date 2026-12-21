<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCoachStore } from '../stores/coachStore';
import { useRestTimerStore } from '../stores/restTimerStore';
import CoachChatPanel from './CoachChatPanel.vue';

const route = useRoute();
const router = useRouter();
const coach = useCoachStore();
const timer = useRestTimerStore();

const coachAvatarSrc = `${import.meta.env.BASE_URL}assets/coach-avatar.jpg`;

const showFloatingBubble = computed(() => route.name !== 'coach' && !coach.drawerOpen);

const isTimerExpanded = computed(
  () => timer.panelOpen || timer.isRunning || timer.isFinished || timer.remainingSeconds > 0
);

const hasFailedMessage = computed(() =>
  coach.messages.some((m) => m.status === 'failed')
);

function expandToFullTab() {
  coach.drawerOpen = false;
  router.push('/coach');
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && coach.drawerOpen) {
    coach.drawerOpen = false;
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown));
onUnmounted(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <!-- Balãozinho flutuante em Treinos / Dieta / Mapas -->
  <Transition name="coach-fab">
    <button
      v-if="showFloatingBubble"
      type="button"
      class="coach-fab-btn fixed right-4 z-[910] flex cursor-pointer items-center gap-2 rounded-full border border-purple-400/50 bg-gradient-to-r from-purple-600 to-indigo-600 py-1.5 pl-1.5 pr-3.5 text-xs font-extrabold text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
      :class="isTimerExpanded ? 'bottom-[142px]' : 'bottom-4'"
      title="Abrir Coach IA flutuante"
      @click="coach.drawerOpen = true"
    >
      <img
        :src="coachAvatarSrc"
        alt="Avatar do Coach"
        class="h-7 w-7 rounded-full object-cover object-top ring-2 ring-purple-200/80"
      />
      <span>Coach</span>
      <span
        v-if="hasFailedMessage"
        class="ml-0.5 h-2.5 w-2.5 rounded-full bg-red-400 ring-2 ring-purple-900"
      ></span>
    </button>
  </Transition>

  <!-- Gaveta Flutuante do Chat -->
  <Transition name="coach-drawer">
    <div
      v-if="coach.drawerOpen && route.name !== 'coach'"
      class="fixed inset-0 z-[960] flex items-end justify-end bg-black/40 p-2.5 backdrop-blur-[2px] sm:p-4"
      @click.self="coach.drawerOpen = false"
    >
      <div class="w-full max-w-[460px] shadow-2xl">
        <CoachChatPanel
          compact
          show-expand-link
          @close="coach.drawerOpen = false"
          @expand="expandToFullTab"
        />
      </div>
    </div>
  </Transition>
</template>
