import { defineConfig, devices } from '@playwright/test'

// E2E 설정: 빌드한 결과를 `pnpm run preview`로 띄우고 실제 브라우저로 주요 흐름을 본다.
// 실행 전에 `pnpm run build`가 필요하다. 서버는 글 목록을 요청 때 Supabase에서 읽으므로 네트워크가 있어야 한다.
// 파일 이름은 `*.e2e.ts`다. `*.test.ts`, `*.spec.ts`로 지으면 Vitest가 함께 집어 간다.
const PORT = 4329 // 직접 띄워 둔 미리보기 서버(4173)와 겹치지 않게 따로 둔다
const isCI = Boolean(process.env.CI)

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: isCI,
  // CI에서는 한 번 다시 돈다. 글을 요청 때 네트워크로 읽어 한 번의 지연으로 실패할 수 있다.
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // 로컬에서는 설치된 Chrome을 쓰고(브라우저를 따로 받지 않는다), CI에서는 Playwright가 받은 Chromium을 쓴다.
    channel: isCI ? undefined : 'chrome',
  },
  // 너비는 DESIGN.md §4의 확인 기준 두 가지다.
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'narrow', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `pnpm run preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/`,
    // 이미 떠 있는 서버를 쓰면 오래된 빌드를 볼 수 있어 늘 새로 띄운다.
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
