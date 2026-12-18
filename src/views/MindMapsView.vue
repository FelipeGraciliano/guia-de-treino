<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import type { DayKey } from '../types/workout';
import { useAppStore } from '../stores/appStore';
import { DAY_LABEL, MIND_MAPS, computeSyncedDays, mmNorm } from '../data/mindMaps';

const store = useAppStore();
const route = useRoute();

const search = ref('');
const groupFilter = ref('todos');
const activeDay = ref<'todos' | 'meu-treino' | DayKey>('todos');

const syncedMap = computed(() => computeSyncedDays(store.currentPlan));

const groups = computed(() => {
  const list: string[] = [];
  MIND_MAPS.forEach((m) => {
    if (!list.includes(m.group)) list.push(m.group);
  });
  return list;
});

const dayChips: Array<{ id: 'todos' | 'meu-treino' | DayKey; label: string; cls?: string }> = [
  { id: 'todos', label: 'Todos do app' },
  { id: 'meu-treino', label: '⭐ Meu treino atual' },
  { id: 'seg', label: 'Segunda', cls: 'mm-chip-seg' },
  { id: 'ter', label: 'Terça', cls: 'mm-chip-ter' },
  { id: 'qua', label: 'Quarta', cls: 'mm-chip-qua' },
  { id: 'qui', label: 'Quinta', cls: 'mm-chip-qui' },
  { id: 'sex', label: 'Sexta', cls: 'mm-chip-sex' }
];

const filteredMaps = computed(() => {
  const q = mmNorm(search.value);
  const g = groupFilter.value;
  return MIND_MAPS.filter((m) => {
    const entry = syncedMap.value[m.id] || { days: [], altDays: [] };
    if (activeDay.value === 'meu-treino') {
      if (entry.days.length === 0) return false;
    } else if (activeDay.value !== 'todos') {
      if (!entry.days.includes(activeDay.value)) return false;
    }
    if (g !== 'todos' && m.group !== g) return false;
    if (!q) return true;
    const hay = mmNorm(
      [m.name, m.group, m.joint, m.tip, m.change, ...m.primary, ...m.secondary, ...m.stabilizers, ...m.aliases].join(
        ' '
      )
    );
    return q.split(' ').every((w) => hay.includes(w));
  });
});

onMounted(() => {
  const ex = route.query.ex;
  if (typeof ex === 'string' && ex) {
    store.openMindMap(ex);
  }
});
</script>

<template>
  <main class="mm-page">
    <div class="mm-tools">
      <input
        v-model="search"
        class="mm-search"
        type="search"
        placeholder="🔎 Buscar exercício ou músculo (ex.: dorsal, tríceps, leg press)…"
        autocomplete="off"
      />
      <select v-model="groupFilter" class="mm-select" aria-label="Filtrar por grupo muscular">
        <option value="todos">Todos os grupos</option>
        <option v-for="g in groups" :key="g" :value="g">{{ g }}</option>
      </select>
    </div>

    <div class="mm-plan-banner">
      <span>
        Plano sincronizado: <b>{{ store.currentPlanObj.label }}</b>
      </span>
      <span>Mostrando dias reais do seu treino + biblioteca completa ({{ MIND_MAPS.length }} mapas)</span>
    </div>

    <div class="mm-day-filter" role="group" aria-label="Filtrar por dia do treino">
      <button
        v-for="chip in dayChips"
        :key="chip.id"
        type="button"
        class="mm-chip"
        :class="[chip.cls, { active: activeDay === chip.id }]"
        @click="activeDay = chip.id"
      >
        {{ chip.label }}
      </button>
    </div>

    <p class="mm-count">
      {{ filteredMaps.length }} {{ filteredMaps.length === 1 ? 'mapa' : 'mapas' }} de
      {{ MIND_MAPS.length }} na biblioteca completa do app
    </p>

    <div class="mm-grid">
      <p v-if="!filteredMaps.length" class="mm-empty">
        Nenhum mapa encontrado. Tente outro exercício ou músculo. 🧠
      </p>
      <button
        v-for="m in filteredMaps"
        :key="m.id"
        type="button"
        class="mm-card"
        @click="store.openMindMap(m.id)"
      >
        <span class="mm-card-top">
          <template v-if="(syncedMap[m.id]?.days || []).length">
            <span
              v-for="d in syncedMap[m.id].days"
              :key="d"
              class="mm-day"
              :class="`mm-day-${d}`"
            >
              {{ (DAY_LABEL[d] || d).slice(0, 3) }}
            </span>
          </template>
          <span v-else-if="(syncedMap[m.id]?.altDays || []).length" class="mm-day mm-day-alt">
            Substituto
          </span>
          <span v-else class="mm-day mm-day-alt">Biblioteca</span>
          <span class="mm-group">{{ m.group }}</span>
        </span>
        <span class="mm-card-name">{{ m.name }}</span>
        <span class="mm-card-primary">🔴 {{ m.primary[0] }}</span>
        <span class="mm-card-cta">🧠 Abrir mapa mental →</span>
      </button>
    </div>
  </main>
</template>
