import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import './assets/home.css'
import './assets/navbar.css'
import './assets/about.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
