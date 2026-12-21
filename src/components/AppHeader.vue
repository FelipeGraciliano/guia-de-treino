<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAppStore } from '../stores/appStore';

const route = useRoute();
const store = useAppStore();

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
