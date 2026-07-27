import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
          "#components": resolve(
              dirname(fileURLToPath(import.meta.url)),
              "src/components"
          ),
          "#constants": resolve(
              dirname(fileURLToPath(import.meta.url)),
              "src/constants",
          ),
          "#store": resolve(
              dirname(fileURLToPath(import.meta.url)),
              "src/store",
          ),
          "#hoc": resolve(
              dirname(fileURLToPath(import.meta.url)),
              "src/hoc",
          ),
          "#window": resolve(
              dirname(fileURLToPath(import.meta.url)),
              "src/window",
          )
      }
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/test/setup.js",
    }
})
