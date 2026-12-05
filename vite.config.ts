import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

// The Cloudflare plugin runs the Worker (worker/index.ts) inside workerd during
// `vite dev`, with local D1/R2/KV/Queue simulation, and builds both the SPA and the Worker.
// Select a Wrangler environment at build time with CLOUDFLARE_ENV=staging|production.
export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
});
