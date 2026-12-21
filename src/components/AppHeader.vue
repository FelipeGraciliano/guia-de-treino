<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useAppStore } from '../stores/appStore';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const route = useRoute();
const store = useAppStore();
const deferredInstallPrompt = ref<BeforeInstallPromptEvent | null>(null);

function onBeforeInstallPrompt(e: Event) {
  e.preventDefault();
  deferredInstallPrompt.value = e as BeforeInstallPromptEvent;
}

function onAppInstalled() {
  deferredInstallPrompt.value = null;
  store.showToast('📲 App instalado na tela inicial!');
}

async function triggerPwaInstall() {
  if (!deferredInstallPrompt.value) return;
  await deferredInstallPrompt.value.prompt();
  const choice = await deferredInstallPrompt.value.userChoice;
  if (choice.outcome === 'accepted') {
    deferredInstallPrompt.value = null;
  }
}

onMounted(() => {
  window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
  window.addEventListener('appinstalled', onAppInstalled);
});

onUnmounted(() => {
  window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
  window.removeEventListener('appinstalled', onAppInstalled);
});

const headerMeta = computed(() => {
  if (route.name === 'dieta') {
    return {
      eyebrow: 'Planejamento Nutricional',
      title: 'Dieta & Déficit Calórico',
      sub: 'Calorias, macros e pesagem na balança para secar mantendo volume'
    };
  }
  if (route.name === 'mapas') {
    return {
      eyebrow: 'Cinesiologia aplicada',
      title: 'Mapas Mentais',
      sub: 'Músculos primários, secundários e estabilizadores de cada exercício — com execução real e passo a passo'
    };
  }
  if (route.name === 'coach') {
    return {
      eyebrow: 'Personal + Nutricionista IA',
      title: 'Coach Gemini',
      sub: 'Converse sobre seus treinos, cargas, substituições e déficit em tempo real'
    };
  }
  return {
    eyebrow: 'Programa de treino',
    title: 'Hipertrofia — 5 dias',
    sub: 'Toque nos quadrados pra marcar as séries feitas'
  };
});
</script>

<template>
  <header>
    <button
      id="themeToggle"
      class="theme-toggle"
      type="button"
      title="Alternar Modo Claro/Escuro"
      @click="store.toggleTheme"
    >
      🌗
    </button>
    <p class="eyebrow">{{ headerMeta.eyebrow }}</p>
    <h1>{{ headerMeta.title }}</h1>
    <p class="sub">{{ headerMeta.sub }}</p>

    <button
      v-if="deferredInstallPrompt"
      type="button"
      class="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold text-emerald-300 transition hover:bg-emerald-500/25"
      @click="triggerPwaInstall"
    >
      📲 Instalar App no Celular
    </button>

    <nav class="app-header-nav">
      <RouterLink to="/" class="app-nav-tab" :class="{ active: route.name === 'treinos' }">
        🏋️ Treinos
      </RouterLink>
      <RouterLink to="/dieta" class="app-nav-tab" :class="{ active: route.name === 'dieta' }">
        🥗 Dieta
      </RouterLink>
      <RouterLink to="/mapas" class="app-nav-tab" :class="{ active: route.name === 'mapas' }">
        🧠 Mapas
      </RouterLink>
      <RouterLink to="/coach" class="app-nav-tab" :class="{ active: route.name === 'coach' }">
        ✨ Coach IA
      </RouterLink>
    </nav>
  </header>
</template>
