import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 把 .md 文件当原始字符串导入，便于在构建期渲染
export default defineConfig({
  // 相对路径 base：让构建产物在 GitHub Pages 等子路径托管下也能正确加载资源
  base: './',
  plugins: [vue()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 1200
  }
})
