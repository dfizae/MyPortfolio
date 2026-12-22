// 빌드 때 Vite가 값으로 바꿔 넣는 상수의 타입. 값은 vite.config.ts의 define이 정한다.

// Vercel이 빌드한 번들인지. 로컬과 CI에서 빌드하면 false다.
declare const __ON_VERCEL__: boolean
