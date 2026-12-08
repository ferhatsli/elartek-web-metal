import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Hashed build files go to /static so public/assets (images, videos) can keep a shorter cache.
  build: { assetsDir: 'static' },
})
