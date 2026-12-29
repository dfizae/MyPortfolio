import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { reactRouter } from '@react-router/dev/vite'

export default defineConfig({
  // 테스트는 컴포넌트 단위라 React Router 플러그인 없이 React 플러그인만 쓴다.
  plugins: [process.env.VITEST ? react() : reactRouter()],

  // Vercel이 빌드할 때만 true가 된다(Vercel이 빌드 환경에 VERCEL=1을 넣는다). 방문 통계 스크립트를 Vercel 배포에만 넣는 데 쓴다.
  define: {
    __ON_VERCEL__: JSON.stringify(process.env.VERCEL === '1'),
  },

  // 개발 서버를 켤 때 코드를 모두 훑어 쓰는 패키지를 한 번에 묶는다.
  // 화면을 연 뒤에 새 패키지를 발견하면 다시 묶는 동안 스크립트가 504로 실패하거나 React가 두 벌 불려 화면이 깨진다 (2026-12-17 재현).
  optimizeDeps: {
    entries: ['src/**/*.{ts,tsx}', '!src/tests/**'],
  },

  // 빌드 때 HTML을 미리 만드는 서버 렌더에서 lottie-react는 Node가 CommonJS 빌드(main)를 읽어
  // default import가 컴포넌트가 아닌 모듈 객체가 된다. 서버 번들에 포함시켜 Vite가 변환하게 한다.
  ssr: {
    noExternal: ['lottie-react'],
  },

  // 무거운 벤더 라이브러리를 개별 청크로 분리해 브라우저 캐싱을 개선한다.
  // 서버 번들에서는 react가 외부 모듈이라 나눌 수 없으므로 클라이언트 빌드에만 적용한다.
  environments: {
    client: {
      build: {
        rollupOptions: {
          output: {
            // 여러 화면이 함께 쓰는 작은 모듈은 저마다 파일 하나로 나뉘어 화면마다 받는 요청이 는다(썸네일 컴포넌트 340 B가 요청 하나였다).
            // 실행할 때 부작용이 없는 2 kB 미만의 파일은 함께 받는 다른 파일에 합친다. 값을 더 키우면 화면이 쓰지 않는 코드까지 받는다.
            experimentalMinChunkSize: 2000,
            manualChunks: {
              react: ['react', 'react-dom'],
              'framer-motion': ['framer-motion'],
              lottie: ['lottie-react'],
            },
          },
        },
      },
    },
  },

  test: {
    globals: true, // 'describe', 'it' 등을 import 없이 사용
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    css: true,
  },
})
