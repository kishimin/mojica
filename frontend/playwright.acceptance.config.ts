import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "../acceptance",
  workers: 1,
  reporter: "list",
  use: { baseURL: "http://localhost:4173", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run dev -- --host localhost --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      ...process.env,
      VITE_ADSENSE_CLIENT_ID: "ca-pub-0000000000000000",
      VITE_ADSENSE_SLOT_ID: "0000000000",
    },
  },
});
