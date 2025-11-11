import { createApp } from 'vue'
import App from './App.vue'
// import App2 from './App2.vue'
import testPlugin from './testPlugin'
import './style/index.css'

const app = createApp(App)
app.use(testPlugin)
app.mount('#app')
