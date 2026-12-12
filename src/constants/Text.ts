// 사용자에게 보이는 모든 문구. 컴포넌트에 직접 쓰지 않고 여기서 가져온다.
export const MESSAGE = Object.freeze({
    // 페이지 메타 (<title>, description, OG). OG 설명은 제출 PDF 소개 첫 문장 (DESIGN.md §6)
    META_TITLE: "김재영 | 프론트엔드 개발자",
    META_DESCRIPTION: "웹에서는 되던 기능이 React Native 앱에서는 동작하지 않는 부분을 찾습니다.",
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
    
    // Profile 카드
    NAME: "이름: 김재영",
    CERTIFICATE: "학력: 가천대학교 글로벌경영 / 소프트웨어 학사 (2025.08 졸업)", 
    PHONENUMBER: "연락처: 010-xxxx-xxxx",
    EMAIL: "이메일: gaza1268@naver.com",
    COMMENT: "“사람들에게 도움을 주는 웹 서비스를 만들고 싶어요.”",
    MY_DIRECTION_TITLE: "개발자로서의 방향",
    MY_DIRECTION_COMMENT: "웹에서는 되던 기능이 React Native 앱에서는 동작하지 않는 부분을 찾습니다.\n최신화되지 않는 값, 키패드에 가려진 입력창, 앱에서 읽히지 않는 응답까지,\n원인을 코드에서 확인하고 공용 훅, 래퍼, API 모듈로 고쳐 왔습니다.",
    MY_EXPERIENCE_TITLE:"교육·협업 경험",
    SKILLS_TITLE: "기술 스택",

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

