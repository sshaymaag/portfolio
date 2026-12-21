import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If deploying to GitHub Pages under a repo (not a custom domain or username.github.io root),
// uncomment and set base to '/your-repo-name/'
export default defineConfig({
  plugins: [react()],
  // base: '/your-repo-name/',
})
