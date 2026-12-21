import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './styles/main.css';

// Mantém tema aplicado antes do primeiro paint
if (localStorage.getItem('theme') === 'light') {
  document.documentElement.classList.add('light-mode');
}

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
