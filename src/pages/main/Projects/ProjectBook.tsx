import { useState } from "react";
import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../../constants/Projects";
import { MESSAGE } from "../../../constants/Text";
import { IMAGE_INFO } from "../../../constants/ImageInfo";
import ProjectMeta, { ProjectLinks, ProjectSkills } from "./ProjectMeta";

// 넘긴 뒤 새 펼침의 내용이 불투명해지는 시간(초) (DESIGN.md §5 프로젝트 책 넘기기).
const FADE_SECONDS = 0.2;

// 장(종이)과 그 안의 내용. 넘겨도 종이는 그대로 있고 내용만 바뀐다.
const PAGE_CLASS = "relative flex w-1/2 bg-surface p-6 text-ink";
const PAGE_CONTENT_CLASS = "flex min-w-0 flex-1 flex-col gap-4";

// 왼쪽 장: 프로젝트 화면을 놓는 자리. 세로 화면은 나란히, 가로 화면은 위아래로 쌓는다.
// 화면 이미지가 없는 프로젝트는 로고를 크게 둔다.
function ScreenPage({ project }: { project: Project }) {
  const screens = project.screens ?? [];
  const isStacked = project.screenLayout === "stack";

  return (
    <div className={`flex min-h-0 flex-1 items-center justify-center gap-4 rounded-2xl bg-ink/5 p-6 ${isStacked ? "flex-col" : ""}`}>
      {screens.map((screen, i) => (
        <img
          key={screen}
          src={screen}
          alt={`${project.name} ${IMAGE_INFO.PROJECT_SCREEN_ALT} ${i + 1}`}
          loading="lazy"
          className={`flex-1 object-contain ${isStacked ? "min-h-0 w-full" : "h-full min-w-0"}`}
        />
      ))}
      {/* 같은 로고가 오른쪽 칸에 이름과 함께 있어 여기서는 장식으로 둔다. */}
      {screens.length === 0 && project.logo && <img src={project.logo} alt="" loading="lazy" className="size-24 rounded-2xl" />}
    </div>
  );
}

// 오른쪽 칸에 겹쳐 둔 두 면(소개, 사례). 보이는 면만 불투명하게 두고 서로 바꾼다 (DESIGN.md §5 프로젝트 책의 오른쪽 칸).
const FACE_CLASS = "absolute inset-0 flex flex-col gap-4 transition-opacity duration-200 motion-reduce:transition-none";
const faceOpacity = (isShown: boolean) => (isShown ? "opacity-100" : "opacity-0");

// 오른쪽 장: 프로젝트 한 건을 담는 칸 하나. 이름, 기간, 링크 아래에 처음에는 소개와 기술을 보여 준다.
// 커서를 올리면 문제 해결 사례로 바뀌고 벗어나면 소개로 돌아온다. 칸을 누르면 사례를 고정한다(키보드와 터치는 누르기로 바꾼다)
// (DESIGN.md §7 프로젝트 책, §9 2026-12-06).
function ProjectPanel({ project }: { project: Project }) {
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cases = project.cases ?? [];
  const showsCases = cases.length > 0 && (isPinned || isHovered);
  // 버튼 위에 놓인 링크로 커서가 옮겨 가도 칸 안에 있는 것으로 본다. 그러지 않으면 링크에 닿을 때 면이 바뀐다.
  const hoverHandlers = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") setIsHovered(true);
    },
    onPointerLeave: () => setIsHovered(false),
  };

  return (
    <>
      {/* 칸 전체를 덮는 전환 버튼. 링크만 이 버튼 위에 놓여 따로 눌린다. 사례가 없는 프로젝트는 바꿀 면이 없어 버튼을 두지 않는다. */}
      {cases.length > 0 && (
        <button
          type="button"
          aria-label={MESSAGE.PROJECT_CASES_TITLE}
          aria-pressed={isPinned}
          onClick={() => setIsPinned((pinned) => !pinned)}
          {...hoverHandlers}
          className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
        />
      )}

      {/* 이름, 로고 */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">{project.name}</h3>
        {project.logo && <img src={project.logo} alt={`${project.name} 로고`} loading="lazy" className="size-10" />}
      </div>
      {/* 기간, 링크. 면이 바뀌어도 링크는 늘 보이게 여기 둔다. */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-line pb-2">
        <p className="text-sm text-ink-muted">{project.period}</p>
        <div className="relative" {...hoverHandlers}>
          <ProjectLinks project={project} />
        </div>
      </div>

      <div className="pointer-events-none relative flex-1">
        {/* 소개 면: 한 줄 소개, 맡은 일, 기술 */}
        <div inert={showsCases} className={`${FACE_CLASS} ${faceOpacity(!showsCases)}`}>
          <p className="text-lg font-semibold">{project.mainTitle}</p>
          {project.role && <p className="text-sm text-ink-muted">{project.role}</p>}
          <div className="mt-auto border-t border-line pt-4">
            <ProjectSkills project={project} />
          </div>
        </div>

        {/* 사례 면: 문제 해결 사례 */}
        <div inert={!showsCases} className={`${FACE_CLASS} ${faceOpacity(showsCases)}`}>
          <p className="text-sm font-bold text-brand">{MESSAGE.PROJECT_CASES_TITLE}</p>
          <ol className="flex flex-col">
            {cases.map((c, i) => (
              <li key={i} className="flex gap-2 border-t border-line py-3 first:border-t-0">
                <span className="font-bold text-brand">{i + 1}.</span>
                <div>
                  <p className="text-sm text-ink-muted">{c.problem}</p>
                  <p className="font-semibold text-ink">{c.solution}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

// 마지막 펼침: 퍼블리싱 작업을 한 장에 두 건씩.
// 묶음 제목은 왼쪽 장에만 보인다. 오른쪽 장에는 같은 제목을 보이지 않게 둬서 자리만 차지하게 하고,
// 두 건이 남은 높이를 똑같이 나눠 갖게 해서 양쪽 장의 프로젝트가 같은 줄에 놓이게 한다.
function PublishingPage({ projects, withHeading = false }: { projects: Project[]; withHeading?: boolean }) {
  return (
    <>
      <div aria-hidden={!withHeading} className={withHeading ? undefined : "invisible"}>
        <h3 className="text-xl font-bold">{MESSAGE.PROJECT_PUBLISHING_TITLE}</h3>
        <p className="text-sm text-ink-muted">{MESSAGE.PROJECT_PUBLISHING_DESC}</p>
      </div>
      <ul className="flex flex-1 flex-col">
        {projects.map((project) => (
          <li key={project.name} className="flex flex-1 flex-col gap-1.5 border-t border-line py-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-lg font-bold">{project.name}</span>
              <span className="text-sm text-ink-muted">{project.period}</span>
            </div>
            <p className="font-semibold">{project.mainTitle}</p>
            <p className="text-sm text-ink-muted">{(project.descriptions ?? []).join(", ")}</p>
            <div className="mt-auto flex items-center justify-between gap-4">
              <ProjectMeta project={project} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

// 진행 막대 칸의 색: 지금 펼침, 지나온 펼침, 남은 펼침 (DESIGN.md §7 프로젝트 책).
const segmentColor = (index: number, currentIndex: number) => {
  if (index === currentIndex) return "bg-brand";
  return index < currentIndex ? "bg-ink" : "bg-line";
};

// label은 진행 막대에서 이 펼침으로 가는 버튼의 이름이다.
type Spread = { key: string; label: string; left: ReactNode; right: ReactNode };

// 펼침 한 장: 왼쪽 장, 오른쪽 장, 가운데 책등 선, 책 테두리.
// fadesIn이면 장의 내용이 불투명해지며 나타난다. 펼침마다 내용을 새로 만들어야 넘길 때마다 다시 나타난다.
function SpreadSheet({ spread, fadesIn }: { spread: Spread; fadesIn: boolean }) {
  const pages = [
    { side: "left", content: spread.left },
    { side: "right", content: spread.right },
  ];

  return (
    <div className="absolute inset-0 flex">
      {pages.map(({ side, content }) => (
        <div key={side} className={PAGE_CLASS}>
          <motion.div
            key={spread.key}
            initial={fadesIn ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: FADE_SECONDS, ease: "easeOut" }}
            className={PAGE_CONTENT_CLASS}
          >
            {content}
          </motion.div>
        </div>
      ))}
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-line" />
      {/* 책 테두리. 바닥과 장이 모두 흰색이라 그림자만으로는 위쪽 경계가 보이지 않는다. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border border-line" />
    </div>
  );
}

type ProjectBookProps = { mainProjects: Project[]; publishingProjects: Project[] };

// 프로젝트를 책처럼 펼쳐 보는 묶음 (lg 이상). 펼침 하나에 프로젝트 하나(왼쪽 장은 화면, 오른쪽 장은 내용 칸), 마지막 펼침에 퍼블리싱 작업을 둔다.
// 첫 프로젝트가 펼쳐진 채로 시작한다. 책의 좌우 버튼과 좌우 화살표 키로 넘기고,
// 책 오른쪽 위에 지금 위치를 진행 막대와 쪽수로 보여 준다. 막대의 칸을 누르면 그 펼침으로 바로 간다 (DESIGN.md §7 프로젝트 책, §9 2026-12-11).
export default function ProjectBook({ mainProjects, publishingProjects }: ProjectBookProps) {
  const [spreadIndex, setSpreadIndex] = useState(0);
  // 한 번이라도 넘겼는지. 처음 그릴 때(빌드 때 만든 HTML 포함)는 내용이 바로 보여야 해서 넘긴 뒤에만 나타나는 효과를 건다.
  const [hasTurned, setHasTurned] = useState(false);
  const reducesMotion = useReducedMotion();

  const publishingHalf = Math.ceil(publishingProjects.length / 2);
  const spreads: Spread[] = [
    ...mainProjects.map((project) => ({
      key: project.name,
      label: project.name,
      left: <ScreenPage project={project} />,
      // 장을 넘기면 칸이 소개 면으로 돌아가도록 프로젝트마다 새로 만든다.
      right: <ProjectPanel key={project.name} project={project} />,
    })),
    {
      key: "publishing",
      label: MESSAGE.PROJECT_PUBLISHING_TITLE,
      left: <PublishingPage projects={publishingProjects.slice(0, publishingHalf)} withHeading />,
      right: <PublishingPage projects={publishingProjects.slice(publishingHalf)} />,
    },
  ];
  const lastIndex = spreads.length - 1;

  const goTo = (index: number) => {
    setHasTurned(true);
    setSpreadIndex(index);
  };

  // 첫 펼침과 마지막 펼침에서는 더 넘어가지 않는다.
  const turn = (step: -1 | 1) => goTo(Math.min(Math.max(spreadIndex + step, 0), lastIndex));

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") turn(1);
    if (event.key === "ArrowLeft") turn(-1);
  };

  const turnButtons: { step: -1 | 1; label: string; isAtEnd: boolean; sideClass: string; arrowPath: string }[] = [
    { step: -1, label: MESSAGE.PROJECT_BOOK_PREV, isAtEnd: spreadIndex === 0, sideClass: "left-0 -translate-x-1/2", arrowPath: "M15 5l-7 7 7 7" },
    { step: 1, label: MESSAGE.PROJECT_BOOK_NEXT, isAtEnd: spreadIndex === lastIndex, sideClass: "right-0 translate-x-1/2", arrowPath: "M9 5l7 7-7 7" },
  ];

  return (
    <div
      role="region"
      aria-label={MESSAGE.PROJECT_BOOK_LABEL}
      onKeyDown={handleKeyDown}
      className="relative w-full max-w-5xl"
    >
      {/* 지금 위치. 책의 오른쪽 위, 섹션 제목과 같은 줄에 둔다 (제목과 책 사이 40px + 제목 줄 48px의 가운데). 진행 막대, 그 오른쪽에 쪽수. */}
      <div className="absolute bottom-full right-0 mb-13 flex items-center gap-4">
        {/* 펼침마다 한 칸. 지나온 펼침은 채우고 지금 펼침은 brand로 칠한다. 칸을 누르면 그 펼침으로 간다. 칸이 얇아 누르는 영역만 키운다. */}
        <ol className="flex gap-1.5">
          {spreads.map((spread, i) => (
            <li key={spread.key}>
              <button
                type="button"
                aria-label={spread.label}
                aria-current={i === spreadIndex ? "true" : undefined}
                onClick={() => goTo(i)}
                className="group flex h-6 cursor-pointer items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span
                  data-filled={i <= spreadIndex}
                  className={`h-1.5 w-8 rounded-full transition-colors duration-200 group-hover:bg-brand motion-reduce:transition-none ${segmentColor(i, spreadIndex)}`}
                />
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="tabular-nums text-ink-muted">
          {spreadIndex + 1} / {spreads.length}
        </p>
      </div>

      {/* 지금 펼침만 그린다. */}
      <div className="relative h-116 w-full overflow-hidden rounded-2xl shadow-lg">
        <SpreadSheet spread={spreads[spreadIndex]} fadesIn={hasTurned && !reducesMotion} />
      </div>

      {/* 넘기는 버튼. 책의 좌우 가장자리에 반씩 걸친다. 넘길 수 없는 쪽은 없애지 않고 흐리게 둔다(포커스가 사라지지 않게). */}
      {turnButtons.map(({ step, label, isAtEnd, sideClass, arrowPath }) => (
        <button
          key={step}
          type="button"
          aria-label={label}
          aria-disabled={isAtEnd}
          onClick={() => turn(step)}
          className={`absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${sideClass} ${isAtEnd ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:text-brand"}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2">
            <path d={arrowPath} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </div>
  );
}
