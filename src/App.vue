<script setup lang="ts">
import { useAppStore } from './stores/appStore';
import AppHeader from './components/AppHeader.vue';
import AppModal from './components/AppModal.vue';
import MindMapModal from './components/MindMapModal.vue';

const store = useAppStore();
</script>

<template>
  <AppHeader />
  <RouterView />
  <AppModal />
  <MindMapModal />
  <div id="saveToast" class="save-toast" :class="{ show: store.toastVisible }">
    {{ store.toastMessage }}
  </div>
</template>
