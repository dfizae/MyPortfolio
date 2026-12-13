export type Experience = {
  name: string;
  duration: string;
  description: string;
  link?: string;
};

// 제출 PDF(2026-10-06) 1쪽 「교육 / 경험」 기준. 기간은 PDF 기준이고, SSAFY 15기의 끝(2026.12)만 2026-12-13에 사용자가 알려 준 값이다. 우아한테크코스 프리코스는 2026-12-13에 뺐다(사용자 결정).
export const EXPERIENCES: Experience[] = [
  {
    name: "SSAFY 15기",
    duration: "2026.01 - 2026.12",
    description: "삼성 청년 SW·AI 아카데미 비전공 자바 과정\n팀 프로젝트 냉큼 · 방방봐 · KeyFin 진행",
  },
  {
    name: "이젠컴퓨터아카데미 - 분당",
    duration: "2024.08 - 2025.01",
    description: "웹 퍼블리싱 및 프론트엔드\n(HTML/CSS/JS/React/Figma) 과정 수료",
  },
];
