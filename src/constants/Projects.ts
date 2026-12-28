export type ProjectLinks = {
  github?: string;
  figma?: string;
  web?: string;
  blog?: string;
};

export type ProjectCase = {
  problem: string;
  solution: string;
};

export type Project = {
  name: string;
  period: string;
  logo?: string;
  screens?: string[];      // 책 왼쪽 장에 놓는 화면 이미지 경로. 없으면 그 자리에 로고를 둔다
  screenLayout?: 'row' | 'stack'; // 화면을 놓는 방향. 세로 화면은 나란히(row, 기본), 가로 화면은 위아래로 쌓는다(stack)
  mainTitle: string;
  role?: string;           // 형태 · 인원 · 맡은 일 한 줄
  descriptions?: string[]; // 작업 포인트 (퍼블리싱 카드)
  cases?: ProjectCase[];   // 문제 → 해결 (앱·웹 프로젝트 카드)
  skill: string[];
  links: ProjectLinks;     // 값이 있는 링크만 아이콘으로 그린다 (DESIGN.md §9 2026-10-12)
};

// 기술 칩의 아이콘과 바탕색. 키는 아래 skill에 적은 이름 그대로다. 여기 없는 기술은 아이콘 없이 기본 바탕으로 보인다.
// 바탕은 그 기술의 아이콘 색을 연하게 쓴 것이다. 검정 계열 아이콘은 ink를 쓴다 (DESIGN.md §2.1 기술 칩 색, §9 2026-12-01).
// React Native는 React, NativeWind는 Tailwind 아이콘을 같이 쓴다. WebRTC는 모니터 그림으로 대신한다 (DESIGN.md §9 2026-11-30).
export type SkillBadge = { icon?: string; tint: string };
const SKILL_ICON_DIR = '/images/icons/skills';
const SCREEN_DIR = '/images/screens';
export const SKILL_BADGES: Record<string, SkillBadge> = {
  'React': { icon: `${SKILL_ICON_DIR}/React.svg`, tint: 'bg-tech-react/30' },
  'React Native': { icon: `${SKILL_ICON_DIR}/React.svg`, tint: 'bg-tech-react/30' },
  'TypeScript': { icon: `${SKILL_ICON_DIR}/TS-icon.png`, tint: 'bg-tech-typescript/30' },
  'JavaScript': { icon: `${SKILL_ICON_DIR}/JS-icon.png`, tint: 'bg-tech-javascript/30' },
  'HTML': { icon: `${SKILL_ICON_DIR}/Html-icon.png`, tint: 'bg-tech-html/30' },
  'CSS': { icon: `${SKILL_ICON_DIR}/Css-icon.png`, tint: 'bg-tech-css/30' },
  'Expo SDK 58': { icon: `${SKILL_ICON_DIR}/Expo.svg`, tint: 'bg-ink/10' },
  'Expo SDK 57': { icon: `${SKILL_ICON_DIR}/Expo.svg`, tint: 'bg-ink/10' },
  'Expo SDK 51': { icon: `${SKILL_ICON_DIR}/Expo.svg`, tint: 'bg-ink/10' },
  'Vue 3': { icon: `${SKILL_ICON_DIR}/Vue.svg`, tint: 'bg-tech-vue/30' },
  'Pinia': { icon: `${SKILL_ICON_DIR}/Pinia.svg`, tint: 'bg-tech-pinia/30' },
  'Tailwind': { icon: `${SKILL_ICON_DIR}/Tailwind.svg`, tint: 'bg-tech-tailwind/30' },
  'NativeWind': { icon: `${SKILL_ICON_DIR}/Tailwind.svg`, tint: 'bg-tech-tailwind/30' },
  'TanStack Query': { icon: `${SKILL_ICON_DIR}/TanStackQuery.svg`, tint: 'bg-tech-tanstack/30' },
  'Zustand': { icon: `${SKILL_ICON_DIR}/Zustand.webp`, tint: 'bg-ink/10' },
  'Swiper': { icon: `${SKILL_ICON_DIR}/Swiper-logo.svg`, tint: 'bg-tech-swiper/30' },
  'Kakao Map': { icon: `${SKILL_ICON_DIR}/Kakao.svg`, tint: 'bg-tech-kakao/30' },
  'WebRTC': { icon: `${SKILL_ICON_DIR}/Monitor.svg`, tint: 'bg-ink/10' },
  'Docker': { tint: 'bg-tech-docker/30' },
  'Jenkins': { tint: 'bg-tech-jenkins/30' },
};

// 앱·웹 프로젝트 — 제출 PDF(2026-10-06) 2쪽과 같은 문장. 방방봐는 PDF 밖이라 git 기록(본인 커밋)으로 확인한 내용만
// 여기록도 PDF 밖이다. 저장소 README와 git 기록으로 확인한 내용만 적었다 (DESIGN.md §9 2026-12-01)
// 화면 이미지는 제출 PDF(Figma)의 캡처를 프로젝트마다 두 장씩 옮긴 것이다 (DESIGN.md §9 2026-12-11)
export const mainProjects: Project[] = [
  {
    name: '여기록',
    period: '2026.10 - 2026.11',
    logo: '/images/icons/yeogirok-logo.png',
    screens: [`${SCREEN_DIR}/yeogirok-1.webp`, `${SCREEN_DIR}/yeogirok-2.webp`], // 일정, 지도 탭
    mainTitle: "다른 여행자의 코스에서 가고 싶은 곳을 골라 일행과 일정을 짜고, 여행 뒤 사진과 영수증으로 여행기를 만드는 Android 앱",
    role: "React Native (Expo) · 6인 팀 · 프론트엔드와 인프라 담당",
    cases: [
      { problem: "Android에서 카카오맵이 그려지지 않는 문제", solution: "카카오맵 JS API를 WebView에 띄우는 방식으로 전환" },
      { problem: "Wi-Fi 위치(오차 100m)가 그대로 쓰여 AR 팁이 거절되는 문제", solution: "GPS를 최대 6초 기다려 가장 정확한 위치를 쓰도록 변경" },
      { problem: "여행방 채팅을 실시간으로 주고받지 못하는 문제", solution: "티켓 인증 WebSocket 연결, 재연결, 빠진 메시지 복구" },
      { problem: "서버에 없는 값을 요구하는 코드가 머지되면 배포가 실패하는 문제", solution: "배포 전 값 점검, 실패 시 자동 되돌리기 추가" },
    ],
    skill: ['React Native', 'TypeScript', 'Expo SDK 58', 'NativeWind', 'TanStack Query', 'Kakao Map', 'WebSocket', 'Docker', 'Jenkins'],
    links: { github: 'https://github.com/SSAFY-A109/Yeogirok', figma: 'https://www.figma.com/design/t6whqCoBlVvwqBs8aCCuvG/%EC%9E%90%EC%9C%A8-A109?node-id=414-485' }
  },
  {
    name: 'KeyFin',
    period: '2026.08.20 - 2026.09.30',
    logo: '/images/icons/keyfin-logo.png',
    screens: [`${SCREEN_DIR}/keyfin-1.webp`, `${SCREEN_DIR}/keyfin-2.webp`], // 홈(방과 캐릭터), 자산
    mainTitle: "이번 달 써도 되는 돈을 알려 주고, 내 방과 캐릭터로 소비 습관을 이어 가게 하는 금융 앱",
    role: "React Native (Expo) · 6인 팀에서 프론트엔드 설계·구현 담당",
    cases: [
      { problem: "홈과 목록에 값이 늦게 반영되는 문제", solution: "TanStack Query 재조회 시점을 확장" },
      { problem: "Android에서 키패드가 입력창을 덮는 문제", solution: "키보드 회피를 공용 래퍼로 전환" },
      { problem: "AI가 지킬 기준이 강제되지 않는 문제", solution: "규칙, 명세 문서, 편집 직후 검사로 구성" },
      { problem: "방이 하나씩 늦게 그려지고, 웹에서 흐리게 보이는 문제", solution: "스프라이트 미리 읽기, 대기 화면 추가" },
    ],
    skill: ['React Native', 'TypeScript', 'Expo SDK 57', 'NativeWind', 'TanStack Query', 'Zustand'],
    links: { github: 'https://github.com/dfizae/KeyFin', figma: 'https://www.figma.com/design/xa7rWgfvEwCLKPlvV6eFQf/KeyFin?node-id=21-5' }
  },
  {
    name: '냉큼',
    period: '2026.06.01 - 2026.07.05',
    logo: '/images/icons/naengkeum-logo.png',
    screens: [`${SCREEN_DIR}/naengkeum-1.webp`, `${SCREEN_DIR}/naengkeum-2.webp`], // 앱의 냉장고, 레시피
    mainTitle: "냉장고 속 식재료를 관리하고, 남은 재료로 만들 수 있는 레시피를 추천하는 서비스",
    role: "Vue 3 웹 → React Native 앱 포팅 · 2인 팀, 프론트엔드 · 앱 포팅 담당",
    cases: [
      { problem: "웹의 로그인 유지를 앱에서 못 쓰는 문제", solution: "SecureStore와 메모리 보관으로 재구성" },
      { problem: "앱에서 AI 추천 응답을 못 읽는 문제", solution: "스트림 읽기를 res.text() 파싱으로 교체" },
      { problem: "소셜 로그인 뒤 앱 복귀 경로가 없는 문제", solution: "app_redirect와 허용 스킴 검사를 추가" },
    ],
    skill: ['Vue 3', 'Pinia', 'React Native', 'Expo SDK 51', 'Zustand'],
    links: { github: 'https://github.com/dfizae/naengkeum' }
  },
  {
    name: '방방봐',
    period: '2026.07.15 - 2026.08.09',
    logo: '/images/icons/bangbangbwa-logo.png',
    screens: [`${SCREEN_DIR}/bangbangbwa-1.webp`, `${SCREEN_DIR}/bangbangbwa-2.webp`], // 화상 투어, 매물 지도
    screenLayout: 'stack',
    mainTitle: "공인중개사와 실시간 화상으로 매물을 확인하고, 체크리스트와 AI 리포트로 기록을 남기는 비대면 부동산 투어 웹 서비스",
    role: "React 웹 · 6인 팀(프론트엔드 3명) · 매물 지도, TURN 서버 구성, AI 프레임 전송, 체크리스트 연동 담당",
    cases: [
      { problem: "모바일·사내망에서 화상 연결이 실패하는 문제", solution: "coturn TURN 서버 구성, ICE 설정을 환경변수로 주입" },
      { problem: "통화를 방해하지 않고 영상으로 AI 하자 탐지를 해야 하는 문제", solution: "프레임을 JPEG로 주기 전송, 이전 요청 중이면 건너뜀" },
      { problem: "지도 영역 크기가 바뀌면 빈 지도가 나오는 문제", solution: "ResizeObserver와 requestAnimationFrame으로 다시 그리기" },
    ],
    skill: ['React', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind', 'Kakao Map', 'WebRTC'],
    links: { github: 'https://github.com/dfizae/bangbangbwa' }
  },
];

// 웹 퍼블리싱 작업 — 아래 작은 묶음으로 보여 준다 (DESIGN.md §9 2026-10-12)
export const publishingProjects: Project[] = [
  {
    name: 'GLYF',
    period: '2025.05',
    logo: '/images/icons/glyf-logo.svg',
    mainTitle: "뷰티 브랜드 홈페이지 리뉴얼",
    descriptions: ["swiper.js 적극 활용", "hover 이팩트 적극 활용"],
    skill: ['HTML', 'CSS', 'JavaScript', 'Swiper'],
    links: { web: 'http://zaero1699.dothome.co.kr/GLYF', github: 'https://github.com/dfizae/GLYF', blog: 'https://blog.naver.com/gaza1268/223878985385' }
  },
  {
    name: 'MyProtein',
    period: '2025.02',
    logo: '/images/icons/myprotein-logo.svg',
    mainTitle: "운동 보조제 회사 홈페이지 리뉴얼",
    descriptions: ["애니메이션 css 활용", "DOM 설계 적극 활용"],
    skill: ['HTML', 'CSS', 'JavaScript'],
    links: { web: 'http://zaero1699.dothome.co.kr/myprotein', github: 'https://github.com/dfizae/myprotein', blog: 'https://blog.naver.com/gaza1268/223834715153' }
  },
  {
    name: 'AstroCafe',
    period: '2024.11',
    logo: '/images/icons/astrocafe-logo.svg',
    mainTitle: "천문대 홈페이지 리뉴얼",
    descriptions: ["배너 및 슬라이드 이미지 포토샵 제작", "버튼 DOM 설계"],
    skill: ['HTML', 'CSS', 'JavaScript', 'Swiper'],
    links: { web: 'http://zaero1699.dothome.co.kr/astrocafe', github: 'https://github.com/dfizae/astrocafe', blog: 'https://blog.naver.com/gaza1268/223817719666' }
  },
  {
    name: 'WaterKingdom',
    period: '2024.10',
    logo: '/images/icons/waterkingdom-icon.svg',
    mainTitle: "워터파크 홈페이지 리뉴얼",
    descriptions: ["아이콘을 포토샵으로 수작업", "quick-menu를 fixed 설계"],
    skill: ['HTML', 'CSS', 'JavaScript', 'Swiper'],
    links: { web: 'http://zaero1699.dothome.co.kr/waterkingdom/', github: 'https://github.com/dfizae/waterkingdom', blog: 'https://blog.naver.com/gaza1268/223802055151' }
  },
];
