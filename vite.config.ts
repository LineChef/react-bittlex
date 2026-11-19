import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // the url prefix the site is served from
  base: '/react-bittlex/',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      less: {
        // imports variables.less in every less file so variables are available globally
        // (reference) means the file is imported only but adds no css
        // this prevents the vars from being duplicated in every file
        additionalData: `@import (reference) '/src/styles/variables.less';`,
      },
    },
  },
})
