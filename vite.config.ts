import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VueSetupExtend()
  ],
  server: {
    proxy: {
      // 匹配所有以 /yida-api 开头的请求
      '/yida-api': {
        target: 'https://api.dingtalk.com', // 宜搭官方 API 服务器地址
        changeOrigin: true, // 开启跨域代理（必须）
        rewrite: (path) => path.replace(/^\/yida-api/, ''), // 保留路径前缀（关键）
        secure: true // 允许 https 协议
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
