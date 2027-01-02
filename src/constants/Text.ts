// 사용자에게 보이는 모든 문구. 컴포넌트에 직접 쓰지 않고 여기서 가져온다.
export const MESSAGE = Object.freeze({
    // 페이지 메타 (<title>, description, OG). 설명은 첫 화면 부제목(TITLE_SUB_DESKTOP)과 같은 문장이다 (DESIGN.md §6)
    META_TITLE: "Dfizae's blog & portfolio",
    META_DESCRIPTION: "사용자가 불편한 곳을 꼼꼼히 찾는 신입 프론트엔드 개발자 김재영",
    META_NAME: "김재영",

    // 블로그 (글 분류, 홈의 글 섹션, 글 목록과 상세)
    POST_CATEGORY_STUDY: "공부",
    POST_CATEGORY_RETROSPECT: "프로젝트 회고",
    POST_CATEGORY_ALGORITHM: "알고리즘",
    BLOG_TITLE: "블로그", // 브라우저 탭 제목
    // 글 목록 화면의 머리말: 작은 영문 라벨, 제목, 설명 (DESIGN.md §6, §7 글 목록 머리말)
    BLOG_LABEL: "BLOG",
    BLOG_HEADING: "CS 지식과 공부 기록을 남기기 위해 만든 블로그 공간입니다.",
    BLOG_TAB_ALL: "전체", // 글 목록의 분류 탭에서 모든 글을 보는 탭
    POSTS_SECTION_TITLE: "Posts",
    POSTS_PINNED_TITLE: "대표 글",
    POSTS_RECENT_TITLE: "최근 글",
    POSTS_EMPTY: "아직 글이 없습니다.",
    POSTS_BACK_HOME: "홈으로",
    // 글 목록의 날짜. 쓴 지 일주일이 안 된 글에만 쓴다
    POST_DATE_TODAY: "오늘",
    POST_DATE_DAYS_AGO: "일 전", // 앞에 날수가 붙는다: 3일 전
    POST_COPY: "마크다운 복사",
    POST_COPY_DONE: "마크다운을 복사했습니다.",
    POST_COPY_FAILED: "복사하지 못했습니다. 다시 눌러 주세요.",
    POST_EDIT: "수정", // 글 상세에서 주인에게만 보이는 링크
    POST_VIEWS: "조회수", // 눈 아이콘 옆 숫자를 읽어 주는 이름
    POST_LIKE: "좋아요",
    POST_LIKE_FAILED: "좋아요를 반영하지 못했습니다. 다시 눌러 주세요.",
    TOAST_LABEL: "알림",

    // 없는 주소와 오류 화면 (src/pages/error). 홈과 블로그로 가는 링크는 POSTS_BACK_HOME, TITLE_CTA를 쓴다
    ERROR_NOT_FOUND_TITLE: "페이지를 찾을 수 없습니다",
    ERROR_NOT_FOUND_GUIDE: "주소가 잘못되었거나 지워진 페이지입니다.",
    ERROR_FAILED_TITLE: "페이지를 열지 못했습니다",
    ERROR_FAILED_GUIDE: "잠시 뒤 다시 시도해 주세요.",
    ERROR_RETRY: "다시 시도",

    // 글쓰기 화면 (/write, 본인만 쓴다)
    WRITE_TITLE: "글쓰기",
    WRITE_LOADING: "불러오는 중입니다.",
    WRITE_LOAD_FAILED: "글쓰기 화면을 불러오지 못했습니다. 잠시 뒤 새로고침해 주세요.",
    WRITE_LOGIN: "GitHub로 로그인",
    WRITE_LOGIN_GUIDE: "사이트 주인만 글을 쓸 수 있습니다.",
    WRITE_LOGIN_FAILED: "로그인하지 못했습니다. 다시 시도해 주세요.",
    WRITE_NOT_OWNER: "이 계정으로는 글을 쓸 수 없습니다.",
    WRITE_LOGOUT: "로그아웃",
    WRITE_NEW: "새 글",
    WRITE_LIST_TITLE: "내 글",
    WRITE_EDIT_TITLE: "글 고치기",
    WRITE_BACK_TO_LIST: "글쓰기 목록으로",
    WRITE_DRAFT_LABEL: "초안",
    WRITE_UNTITLED: "제목 없음",
    WRITE_STEP_BODY: "본문 쓰기",
    WRITE_STEP_INFO: "글 정보",
    WRITE_NEXT: "다음",
    WRITE_PREV: "이전",
    WRITE_FIELD_TITLE: "제목",
    WRITE_FIELD_SLUG: "주소",
    WRITE_FIELD_SLUG_HINT: "영문 소문자, 숫자, 하이픈만 씁니다. 비워 두면 날짜로 채웁니다.",
    WRITE_FIELD_DATE: "날짜",
    WRITE_FIELD_CATEGORY: "분류",
    WRITE_FIELD_SUMMARY: "요약",
    WRITE_FIELD_SUMMARY_HINT: "글 목록과 링크 미리보기에 보이는 한두 문장입니다.",
    WRITE_FIELD_BODY: "본문",
    WRITE_FIELD_BODY_HINT: "마크다운으로 씁니다. 글 안 제목은 ##부터 씁니다.",
    WRITE_BODY_TABS: "본문 보기 방식",
    WRITE_TAB_EDIT: "편집",
    WRITE_TAB_PREVIEW: "미리보기",
    WRITE_PREVIEW_LOADING: "미리보기를 만드는 중입니다.",
    WRITE_PREVIEW_EMPTY: "본문을 쓰면 여기에 보입니다.",
    WRITE_PREVIEW_FAILED: "미리보기를 만들지 못했습니다. 편집으로 갔다가 다시 열어 주세요.",
    WRITE_FIELD_THUMBNAIL: "썸네일",
    WRITE_FIELD_THUMBNAIL_HINT: "글 목록에서 제목 옆에 보이는 그림입니다. 고르지 않으면 글자만 보입니다.",
    WRITE_THUMBNAIL_REMOVE: "썸네일 지우기",
    WRITE_FIELD_PINNED: "대표 글로 두기",
    WRITE_FIELD_PUBLISHED: "공개하기",
    WRITE_ERROR_REQUIRED: "이 칸을 채워 주세요.",
    WRITE_ERROR_SLUG: "영문 소문자, 숫자, 하이픈으로만 써 주세요.",
    WRITE_ERROR_SLUG_TAKEN: "이미 쓰고 있는 주소입니다.",
    WRITE_ERROR_THUMBNAIL: "그림을 올리지 못했습니다. 다른 그림으로 다시 시도해 주세요.",
    WRITE_SAVE: "저장",
    WRITE_SAVE_DRAFT: "임시저장",
    WRITE_SAVING: "저장 중...",
    WRITE_SAVED_DRAFT: "초안으로 저장했습니다.",
    WRITE_SAVED_PUBLIC: "저장했습니다. 글 목록에는 1분쯤 뒤, 홈에는 2분쯤 뒤에 보입니다.",
    WRITE_SAVE_FAILED: "저장하지 못했습니다. 쓴 내용은 그대로 있으니 다시 눌러 주세요.",
    WRITE_LEAVE_TITLE: "저장하지 않고 나갈까요?",
    WRITE_LEAVE_GUIDE: "저장하지 않은 내용은 사라집니다.",
    WRITE_LEAVE_STAY: "계속 쓰기",
    WRITE_LEAVE: "나가기",
    WRITE_DELETE: "삭제",
    WRITE_DELETE_TITLE: "이 글을 삭제할까요?",
    WRITE_DELETE_GUIDE: "삭제한 글은 되돌릴 수 없습니다.",
    WRITE_DELETE_CANCEL: "취소",
    WRITE_DELETING: "삭제 중...",
    WRITE_DELETED: "글을 삭제했습니다.",
    WRITE_DELETE_FAILED: "삭제하지 못했습니다. 다시 눌러 주세요.",
    // 여닫는 창의 글 분류 링크 (메뉴 라벨은 영문, DESIGN.md §6)
    NAV_STUDY: "Study",
    NAV_RETROSPECT: "Retrospective",
    NAV_ALGORITHM: "Algorithm",

    // 첫 화면 제목 (모바일은 줄바꿈 위치가 다르다)
    TITLE: "Dfizae",
    TITLE_SUB_DESKTOP: "사용자가 불편한 곳을 꼼꼼히 찾는 신입 프론트엔드 개발자 김재영",
    TITLE_SUB_MOBILE: "사용자가 불편한 곳을 꼼꼼히 찾는\n신입 프론트엔드 개발자 김재영",
    // 부제목에서 accent 색으로 강조할 낱말. 두 문구에 모두 들어 있어야 한다 (DESIGN.md §6 첫 화면 문구)
    TITLE_HIGHLIGHTS: ["프론트엔드", "개발자"],
    TITLE_CTA: "블로그 가기",
    // 첫 화면 아래 띠에 흐르는 특징. 화면에는 대문자로 보인다
    TITLE_TRAITS: ["Build design pipeline", "React, TS, Tailwind", "Smooth UX"],

    // 위에 고정된 헤더, 홈 오른쪽의 섹션 비즈, 여닫는 창
    MENU_HERO: 'Hero', // 섹션 비즈의 맨 위 구슬 (첫 화면)
    MENUS: ['Profile', 'Skill', 'Project', 'Contact'],
    SKIP_TO_MAIN: "본문으로 건너뛰기", // Tab을 처음 누르면 나타나는 링크 (DESIGN.md §7)
    NAV_LABEL: "주 메뉴",
    NAV_SECTIONS: "홈 섹션",
    NAV_CATEGORIES: "글 분류",
    MENU_OPEN: "메뉴 열기",
    MENU_CLOSE: "메뉴 닫기",
    
    // Profile 섹션
    NAME: "김재영",
    HANDLE: "Dfizae", // 사원증의 닉네임. 도입 애니메이션의 마지막 글자(ProfileIntro.ts)와 같아야 한다
    HANDLE_ORIGIN: "Definition + zae", // 닉네임을 만든 낱말. 도입에서 닉네임에 쓰인 글자만 남아 HANDLE이 된다
    HANDLE_MEANING: "= 나(김재영)를 정의하다.", // 닉네임 뒤에 이어지는 뜻. 좁은 화면에서는 이 앞에서 줄을 바꾼다
    INTRO_SKIP: "Skip",
    CERTIFICATE: "학력: 가천대학교 글로벌경영 / 소프트웨어 학사 졸업", 
    EMAIL: "이메일: gaza1268@naver.com",
    MY_DIRECTION_COMMENT: "학과 모바일 프로그래밍 수업의 팀 과제 발표에서 건물 소방 앱을 봤습니다.\n불이 난 곳과 소화기, 소화전, 비상구의 위치를 직관적으로 알려 주는 UI였습니다.\n좋은 서비스를 제공하려면 좋은 UI/UX가 필요하다는 데 매력을 느껴 개발을 시작했습니다.\n사람들과 함께 협업하면서 성장해나가는 것을 좋아하고, 새로운 것을 배우는 것에 즐거움을 느낍니다.\n사용자가 불편한 곳을 꼼꼼히 찾는 개발자가 되겠습니다.",
    // Profile 소개에서 형광펜으로 칠하는 구절. CERTIFICATE, EMAIL, MY_DIRECTION_COMMENT에 있는 글자 그대로, 화면에 나오는 순서대로 쓴다 (DESIGN.md §7 형광펜 강조)
    PROFILE_HIGHLIGHTS: ["학력:", "이메일:", "좋은 서비스를 제공", "좋은 UI/UX가 필요", "매력을 느껴 개발을 시작", "사용자가 불편한 곳을 꼼꼼히 찾는 개발자"],
    // 핵심 역량: 역량마다 소제목 한 줄과 설명 한두 문장. 프로젝트 이름과 수치는 넣지 않는다 (DESIGN.md §6 Profile 문구)
    MY_STRENGTHS_TITLE: "핵심 역량",
    MY_STRENGTHS: [
        {
            title: "웹과 앱",
            description: "React 웹과 React Native 앱을 함께 만듭니다. 같은 기능도 실행 환경이 바뀌면 저장소, 네트워크, 화면 전환부터 다시 확인합니다.",
        },
        {
            title: "디자인 토큰",
            description: "색, 글자 크기, 간격은 토큰으로만 쓰고, 벗어난 값은 자동 검사로 커밋 전에 걸러냅니다. 만든 화면은 실제 기기에서 끝까지 눌러 봅니다.",
        },
        {
            title: "서버 상태",
            description: "서버에서 온 값은 캐시와 재조회 시점을 정해 다룹니다. 화면에 옛 값이 남지 않도록 언제 다시 받을지를 먼저 정합니다.",
        },
        {
            title: "렌더링과 비동기",
            description: "화면이 불필요하게 다시 그려지거나 요청이 겹치는 문제를 원인부터 찾습니다. effect의 의존성과 정리 시점을 확인합니다.",
        },
    ],

    // Skills 섹션
    SKILLS_SECTION_TITLE: "Skills",

    // Contact 폼
    FORM_SUCCESS_TITLE: "감사합니다!",
    FORM_SUCCESS_BODY: "메시지가 성공적으로 전송되었습니다.",
    FORM_LABEL_NAME: "성함",
    FORM_LABEL_EMAIL: "이메일",
    FORM_LABEL_MESSAGE: "문의 내용",
    FORM_BUTTON_SEND: "보내기",
    FORM_BUTTON_SENDING: "전송 중...",
    FORM_FAILED: "메시지를 보내지 못했습니다. 쓴 내용은 그대로 있으니 다시 눌러 주세요.",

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

