import { defineConfig } from "@playwright/test";
import { readFileSync } from "node:fs";

const settings = JSON.parse(readFileSync(new URL("../deploy/settings.json", import.meta.url), "utf8"));
const basePath = `/${String(settings.basePath || "teli.gr").replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
const localSite = `http://127.0.0.1:5051${basePath}`;

export default defineConfig({
  testDir: "./test/browser",
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: localSite,
    locale: "el-GR",
    trace: "retain-on-failure",
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {},
  },
  webServer: {
    command: "node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5051 --strictPort",
    timeout: 120000,
    url: localSite,
    reuseExistingServer: !process.env.CI,
  },
});
