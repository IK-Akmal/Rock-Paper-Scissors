import { defineConfig } from "@playwright/test";

const deployment = process.env.E2E_BASE_URL;
const localURL = "http://127.0.0.1:4279";

export default defineConfig({
  testDir: "e2e",
  use: { baseURL: deployment || localURL },
  webServer: deployment
    ? undefined
    : {
        command:
          "npm run build && npm run preview -- --host 127.0.0.1 --port 4279 --strictPort",
        url: localURL,
      },
});
