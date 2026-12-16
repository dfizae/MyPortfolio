import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src',
  // 요청이 올 때 서버(Vercel 함수)에서 렌더링한다. 글 목록과 글 상세가 여기에 해당한다.
  ssr: true,
  // 소개(/)는 내용이 배포 때만 바뀌므로 빌드할 때 HTML을 미리 만들어 정적 파일로 내보낸다.
  prerender: ['/'],
} satisfies Config
