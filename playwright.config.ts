import { defineConfig } from "@playwright/test";
export default defineConfig({testDir:"tests/e2e",use:{baseURL:"http://localhost:3000",trace:"retain-on-failure"},webServer:{command:"pnpm start",url:"http://localhost:3000",reuseExistingServer:!process.env.CI},reporter:[["list"],["html",{open:"never"}]]});
