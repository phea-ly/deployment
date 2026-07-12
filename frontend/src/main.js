// main.js — Application bootstrap
// This is the entry point for Vue. We create the app, register plugins, and mount it.

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/style.css'

const app = createApp(App)

// Pinia is Vue's official state management library (the replacement for Vuex)
app.use(createPinia())

// Vue Router handles navigation between pages without full page reloads
app.use(router)

// Mount the app to the <div id="app"> in index.html
app.mount('#app')
