import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx(), vueDevTools(), dts({ tsconfigPath: './tsconfig.app.json' })],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ChrisElement',
      // 打包文件名
      fileName: 'ch-element',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named', // 具名导出
        globals: {
          vue: 'Vue', // UMD时，全局变量名为Vue
        },
        // 静态文件命名更改
        assetFileNames: () => {
          return 'assets/[name][extname]'
        },
      },
    },
  },
})
