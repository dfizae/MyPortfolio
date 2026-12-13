// 사용자에게 보이는 모든 문구. 컴포넌트에 직접 쓰지 않고 여기서 가져온다.
export const MESSAGE = Object.freeze({
    // 페이지 메타 (<title>, description, OG). 설명은 첫 화면 부제목(TITLE_SUB_DESKTOP)과 같은 문장이다 (DESIGN.md §6)
    META_TITLE: "김재영 | 프론트엔드 개발자",
    META_DESCRIPTION: "사용자가 불편한 곳을 꼼꼼히 찾는 신입 프론트엔드 개발자 김재영",
    META_NAME: "김재영",

    // 블로그 (글 분류, 홈의 글 섹션, 글 목록과 상세)
    POST_CATEGORY_STUDY: "공부",
    POST_CATEGORY_RETROSPECT: "프로젝트 회고",
    POST_CATEGORY_ALGORITHM: "알고리즘",
    BLOG_TITLE: "블로그",
    POSTS_SECTION_TITLE: "Posts",
    POSTS_PINNED_TITLE: "대표 글",
    POSTS_RECENT_TITLE: "최근 글",
    POSTS_EMPTY: "아직 글이 없습니다.",
    POSTS_BACK_HOME: "홈으로",
    // 위쪽 메뉴의 글 분류 링크 (메뉴 라벨은 영문, DESIGN.md §6)
    NAV_STUDY: "Study",
    NAV_RETROSPECT: "Retrospective",
    NAV_ALGORITHM: "Algorithm",

    // 첫 화면 제목 (모바일은 줄바꿈 위치가 다르다)
    TITLE: "Dfizae",
    TITLE_SUB_DESKTOP: "사용자가 불편한 곳을 꼼꼼히 찾는 신입 프론트엔드 개발자 김재영",
    TITLE_SUB_MOBILE: "사용자가 불편한 곳을 꼼꼼히 찾는\n신입 프론트엔드 개발자 김재영",
    // 부제목에서 accent 색으로 강조할 낱말. 두 문구에 모두 들어 있어야 한다 (DESIGN.md §9 2026-11-30)
    TITLE_HIGHLIGHTS: ["프론트엔드", "개발자"],
    TITLE_CTA: "블로그 가기",
    // 첫 화면 아래 띠에 흐르는 특징. 화면에는 대문자로 보인다
    TITLE_TRAITS: ["Build design pipeline", "React, TS, Tailwind", "Smooth UX"],

    // 위에 고정된 헤더
    MENUS: ['Profile', 'Project', 'Contact'],
    NAV_LABEL: "주 메뉴",
    MENU_OPEN: "메뉴 열기",
    MENU_CLOSE: "메뉴 닫기",
    
    // Profile 섹션
    NAME: "김재영",
    CERTIFICATE: "학력: 가천대학교 글로벌경영 / 소프트웨어 학사 졸업", 
    EMAIL: "이메일: gaza1268@naver.com",
    MY_DIRECTION_COMMENT: "학과 모바일 프로그래밍 수업의 팀 과제 발표에서 건물 소방 앱을 봤습니다.\n불이 난 곳과 소화기, 소화전, 비상구의 위치를 직관적으로 알려 주는 UI였습니다.\n좋은 서비스를 제공하려면 좋은 UI/UX가 필요하다는 데 매력을 느껴 개발을 시작했습니다.",
    // 핵심 역량: 역량마다 제목 한 줄과 근거 한 줄. 사진과 소개 글 아래에 가로로 나란히 놓는다
    MY_STRENGTHS_TITLE: "핵심 역량",
    MY_STRENGTHS: [
        {
            title: "실제 기기에서 끝까지 확인합니다",
            evidence: "KeyFin에서 Android 키패드가 입력창을 덮는 것을 발견해 입력 화면 7개를 공용 래퍼로 바꿨습니다.",
        },
        {
            title: "기준을 먼저 정하고 숫자로 판단합니다",
            evidence: "여기록에서 핀 2000개 기준(1초, 50fps, 50ms)을 재기 전에 정하고, Galaxy S10에서 335ms, 51fps, 33ms를 확인했습니다.",
        },
        {
            title: "AI 도구에 기준을 세우고 결과를 검수합니다",
            evidence: "KeyFin에서 규칙 10개와 편집 직후 토큰 검사를 두었고, AI가 틀리게 낸 결과 3건은 직접 확인해 바로잡았습니다.",
        },
    ],
    MY_EXPERIENCE_TITLE:"교육·협업 경험",

    // Skills 섹션
    SKILLS_SECTION_TITLE: "Skills",
    SKILLS_FILTER_LABEL: "기술 분류",
    SKILLS_LIST_LABEL: "기술 목록",

    // Contact 폼
    FORM_SUCCESS_TITLE: "감사합니다!",
    FORM_SUCCESS_BODY: "메시지가 성공적으로 전송되었습니다.",
    FORM_LABEL_NAME: "성함",
    FORM_LABEL_EMAIL: "이메일",
    FORM_LABEL_MESSAGE: "문의 내용",
    FORM_BUTTON_SEND: "보내기",
    FORM_BUTTON_SENDING: "전송 중...",

    // Project 카드
    PROJECT_STACK: "사용한 기술",
    PROJECT_CASES_TITLE: "문제 해결 사례",
    PROJECT_PUBLISHING_TITLE: "웹 퍼블리싱 작업",
    PROJECT_PUBLISHING_DESC: "HTML · CSS · JavaScript로 만든 리뉴얼 사이트 (2024.10 - 2025.05)",
    PROJECT_BOOK_LABEL: "프로젝트 책",
    PROJECT_BOOK_PREV: "이전 장",
    PROJECT_BOOK_NEXT: "다음 장",
    PROJECT_LINK_WEB: "웹사이트",
    PROJECT_LINK_GITHUB: "깃허브",
});

