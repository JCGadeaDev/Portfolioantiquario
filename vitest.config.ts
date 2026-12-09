import { defineConfig } from 'vitest/config';

// Pruebas unitarias (tests/unit) y comprobaciones del HTML generado (tests/dist, requieren `pnpm build`).
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
