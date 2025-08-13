import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import './assets/index.css'
import router from './router'
import AOS from 'aos';
import 'aos/dist/aos.css';

const app = createApp(App)

app.use(createPinia())
app.use(router)
AOS.init();
app.mount('#app')
