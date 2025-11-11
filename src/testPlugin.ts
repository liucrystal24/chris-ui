import type { App } from 'vue'
import Button from '@/components/Button/Button.vue'

const testPlugin = (app: App) => {
  app.config.globalProperties.$echo = (name: string) => {
    return `hello ${name}`
  }
  app.component('cr-button', Button)
  app.provide('test', 'test from plugin')
}

export default testPlugin
