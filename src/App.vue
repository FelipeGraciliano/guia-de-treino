<script setup lang="ts">
import { useAppStore } from './stores/appStore';
import AppHeader from './components/AppHeader.vue';
import AppModal from './components/AppModal.vue';
import MindMapModal from './components/MindMapModal.vue';
import RestTimerBar from './components/RestTimerBar.vue';
import CoachFloatingWidget from './components/CoachFloatingWidget.vue';

const store = useAppStore();
</script>

<template>
  <AppHeader />
  <RouterView />
  <AppModal />
  <MindMapModal />
  <RestTimerBar />
  <CoachFloatingWidget />
  <div id="saveToast" class="save-toast" :class="{ show: store.toastVisible }">
    {{ store.toastMessage }}
  </div>
</template>
