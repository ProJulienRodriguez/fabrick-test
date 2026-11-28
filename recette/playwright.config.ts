import { defineConfig } from '@playwright/test';

/** Recette de l'application réécrite : BASE_URL (interface), PW_CHANNEL=chrome pour le Chrome du poste. */
export default defineConfig({
  testDir: './tests',
  timeout: 15_000,
  reporter: [['list'], ['json', { outputFile: 'resultats-recette.json' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:5173',
    channel: process.env.PW_CHANNEL || undefined,
  },
});
