import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  base: '/sukanyanew/memberPanel',
  plugins: [react(),
   

  ],
  css: {
  devSourcemap: true,
  // preprocessorOptions: {
  //   scss: {
  //     sourceMap: true,
  //   },
  // },
},
build: {
  sourcemap: true,
},

});