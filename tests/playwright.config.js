/* #BilimKıvılcımı test ayarları. Çalıştırmak için: cd tests && npm ci && npx playwright install chromium && npx playwright test */
const { defineConfig, devices } = require('@playwright/test');
const PORT = 8765;
module.exports = defineConfig({
  testDir: '.',
  timeout: 180000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL: `http://localhost:${PORT}/`, trace: 'off', serviceWorkers: 'block', ...(process.env.CHROMIUM_PATH ? {launchOptions:{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']}} : {}) },
  projects: [
    { name: 'telefon', use: { ...devices['Pixel 7'] } },
    { name: 'masaustu', use: { viewport: { width: 1280, height: 800 } }, testMatch: /(sayfalar|ekran-cek)\.spec\.js/ }
  ],
  webServer: { command: `python3 -m http.server ${PORT} --directory ..`, port: PORT, stdout: 'ignore', stderr: 'ignore', reuseExistingServer: true }
});
