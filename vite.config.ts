import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  server: {
    host: '0.0.0.0',
    port: 5174,
    strictPort: true,
  },
  build: {
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 40,
            },
            {
              name: 'three-core',
              test: /node_modules[\\/]three[\\/]/,
              priority: 30,
            },
            {
              name: 'r3f-ecosystem',
              test: /node_modules[\\/](@react-three|three-stdlib|troika-|maath|suspend-react|its-fine|zustand|camera-controls)/,
              priority: 25,
            },
            {
              name: 'ui-motion-vendor',
              test: /node_modules[\\/](gsap|framer-motion|motion-|lucide-react)/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})

