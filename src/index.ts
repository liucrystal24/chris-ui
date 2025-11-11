import type { App } from 'vue'

import ChrisButton from '@/components/Button'

import './style/index.css'

const components = [ChrisButton]

const install = (app: App) => {
  components.forEach((component) => {
    app.component(component.name!, component)
  })
}

export { ChrisButton, install }

export default {
  install,
}
