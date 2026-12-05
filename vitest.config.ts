import { defineConfig } from 'vitest/config';

// Kept separate from vite.config.ts so unit tests do not boot the Cloudflare runtime plugin.
export default defineConfig({
  test: { include: ['src/**/*.test.ts', 'worker/**/*.test.ts'] },
});
