import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project from /swiss_travel_plan_2026/, so the
// build needs that base path; the dev server stays at root.
// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/swiss_travel_plan_2026/' : '/',
  plugins: [react()],
}))
