import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Import Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// custom scss
import './assets/custom-bootstrap.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
