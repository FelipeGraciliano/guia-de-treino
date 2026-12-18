import { createRouter, createWebHashHistory } from 'vue-router';
import WorkoutView from '../views/WorkoutView.vue';
import DietView from '../views/DietView.vue';
import MindMapsView from '../views/MindMapsView.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'treinos', component: WorkoutView },
    { path: '/dieta', name: 'dieta', component: DietView },
    { path: '/mapas', name: 'mapas', component: MindMapsView }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
