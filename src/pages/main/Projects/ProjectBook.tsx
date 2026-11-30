import { useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../../constants/Projects";
import { MESSAGE } from "../../../constants/Text";
import ProjectMeta from "./ProjectMeta";

// 한 장을 넘기는 데 걸리는 시간(초) (DESIGN.md §5 책장 넘김).
const TURN_SECONDS = 0.7;

const PAGE_CLASS = "absolute inset-0 flex flex-col gap-4 bg-surface p-8 text-ink shadow-lg backface-hidden";
const LEFT_PAGE_CLASS = `${PAGE_CLASS} rounded-l-2xl`;
const RIGHT_PAGE_CLASS = `${PAGE_CLASS} rounded-r-2xl`;
const BUTTON_CLASS =
  "rounded-lg bg-surface px-6 py-2.5 font-bold text-ink shadow-lg transition-colors duration-200 hover:bg-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-surface disabled:hover:text-ink";

// 책등 선. 왼쪽 장의 오른쪽 가장자리에 그린다. 둥근 장에 한쪽 테두리를 두르지 않으려고 따로 둔다.
function Spine() {
  return <span aria-hidden="true" className="absolute inset-y-0 right-0 w-px bg-line" />;
}

// 왼쪽 장: 프로젝트 이름, 기간, 한 줄 소개, 맡은 일, 기술과 링크.
function InfoPage({ project }: { project: Project }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">{project.name}</h3>
        {project.logo && <img src={project.logo} alt={`${project.name} 로고`} className="size-10" />}
      </div>
      <p className="border-b-2 border-line pb-2 text-sm text-ink-muted">{project.period}</p>
      <p className="text-lg font-semibold">{project.mainTitle}</p>
      {project.role && <p className="text-sm text-ink-muted">{project.role}</p>}
      <div className="mt-auto flex flex-col gap-4 border-t border-line pt-4">
        <ProjectMeta project={project} />
      </div>
    </>
  );
}

// 오른쪽 장: 문제 해결 사례.
function CasesPage({ project }: { project: Project }) {
  return (
    <>
      <p className="text-sm font-bold text-brand">{MESSAGE.PROJECT_CASES_TITLE}</p>
      <ol className="flex flex-col">
        {(project.cases ?? []).map((c, i) => (
          <li key={i} className="flex gap-2 border-t border-line py-3 first:border-t-0">
            <span className="font-bold text-brand">{i + 1}.</span>
            <div>
              <p className="text-sm text-ink-muted">{c.problem}</p>
              <p className="font-semibold text-ink">{c.solution}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

// 마지막 펼침: 퍼블리싱 작업을 한 장에 두 건씩. 묶음 제목은 왼쪽 장에만 둔다.
function PublishingPage({ projects, withHeading = false }: { projects: Project[]; withHeading?: boolean }) {
  return (
    <>
      {withHeading && (
        <div>
          <h3 className="text-xl font-bold">{MESSAGE.PROJECT_PUBLISHING_TITLE}</h3>
          <p className="text-sm text-ink-muted">{MESSAGE.PROJECT_PUBLISHING_DESC}</p>
        </div>
      )}
      <ul className="flex flex-col">
        {projects.map((project) => (
          <li key={project.name} className="flex flex-col gap-1.5 border-t border-line py-3 first:border-t-0">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-lg font-bold">{project.name}</span>
              <span className="text-sm text-ink-muted">{project.period}</span>
            </div>
            <p className="font-semibold">{project.mainTitle}</p>
            <p className="text-sm text-ink-muted">{(project.descriptions ?? []).join(", ")}</p>
            <div className="flex items-center justify-between gap-4">
              <ProjectMeta project={project} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

type Spread = { key: string; left: ReactNode; right: ReactNode };
type ProjectBookProps = { mainProjects: Project[]; publishingProjects: Project[] };

// 프로젝트를 책처럼 넘겨 보는 묶음 (lg 이상). 펼침 하나에 프로젝트 하나, 마지막 펼침에 퍼블리싱 작업을 둔다.
// 첫 프로젝트가 펼쳐진 채로 시작하고, 버튼이나 좌우 화살표 키로 한 장씩 넘긴다 (DESIGN.md §7 프로젝트 책, §9 2026-11-30).
export default function ProjectBook({ mainProjects, publishingProjects }: ProjectBookProps) {
  const [spreadIndex, setSpreadIndex] = useState(0);
  // 지금 넘어가는 장. 넘어가는 동안 다른 장 위에 보이도록 맨 위로 올린다.
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);
  const reducesMotion = useReducedMotion();

  const publishingHalf = Math.ceil(publishingProjects.length / 2);
  const spreads: Spread[] = [
    ...mainProjects.map((project) => ({
      key: project.name,
      left: <InfoPage project={project} />,
      right: <CasesPage project={project} />,
    })),
    {
      key: "publishing",
      left: <PublishingPage projects={publishingProjects.slice(0, publishingHalf)} withHeading />,
      right: <PublishingPage projects={publishingProjects.slice(publishingHalf)} />,
    },
  ];
  const lastIndex = spreads.length - 1;

  const turnTo = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex > lastIndex || nextIndex === spreadIndex) return;
    // 장 k는 펼침 k와 k+1 사이에 있다. 앞으로든 뒤로든 움직이는 장은 두 펼침 중 작은 쪽 번호다.
    setTurningLeaf(Math.min(nextIndex, spreadIndex));
    setSpreadIndex(nextIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") turnTo(spreadIndex + 1);
    if (event.key === "ArrowLeft") turnTo(spreadIndex - 1);
  };

  return (
    <div
      role="region"
      aria-label={MESSAGE.PROJECT_BOOK_LABEL}
      onKeyDown={handleKeyDown}
      className="flex w-full max-w-5xl flex-col items-center gap-6"
    >
      <div className="relative h-116 w-full perspective-distant">
        {/* 맨 아래에 깔린 두 장: 첫 펼침의 왼쪽, 마지막 펼침의 오른쪽 */}
        <div inert={spreadIndex !== 0} className="absolute inset-y-0 left-0 w-1/2">
          <div className={LEFT_PAGE_CLASS}>
            {spreads[0].left}
            <Spine />
          </div>
        </div>
        <div inert={spreadIndex !== lastIndex} className="absolute inset-y-0 right-0 w-1/2">
          <div className={RIGHT_PAGE_CLASS}>{spreads[lastIndex].right}</div>
        </div>

        {/* 넘기는 장: 앞면은 이 펼침의 오른쪽, 뒷면은 다음 펼침의 왼쪽. 책등(왼쪽 가장자리)을 축으로 돈다. */}
        {spreads.slice(0, -1).map((spread, leaf) => {
          const isTurned = leaf < spreadIndex;
          const restingOrder = isTurned ? leaf : lastIndex - leaf;
          return (
            <motion.div
              key={spread.key}
              initial={false}
              animate={{ rotateY: isTurned ? -180 : 0 }}
              transition={{ duration: reducesMotion ? 0 : TURN_SECONDS, ease: "easeOut" }}
              onAnimationComplete={() => setTurningLeaf((current) => (current === leaf ? null : current))}
              style={{ zIndex: turningLeaf === leaf ? spreads.length + 1 : restingOrder + 1 }}
              className="absolute inset-y-0 right-0 w-1/2 origin-left transform-3d"
            >
              <div inert={spreadIndex !== leaf} className={RIGHT_PAGE_CLASS}>
                {spread.right}
              </div>
              <div inert={spreadIndex !== leaf + 1} className={`${LEFT_PAGE_CLASS} rotate-y-180`}>
                {spreads[leaf + 1].left}
                <Spine />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 넘기는 버튼과 지금 위치 */}
      <div className="flex items-center gap-6">
        <button type="button" onClick={() => turnTo(spreadIndex - 1)} disabled={spreadIndex === 0} className={BUTTON_CLASS}>
          {MESSAGE.PROJECT_BOOK_PREV}
        </button>
        <p aria-live="polite" className="text-ink-muted">
          {spreadIndex + 1} / {spreads.length}
        </p>
        <button type="button" onClick={() => turnTo(spreadIndex + 1)} disabled={spreadIndex === lastIndex} className={BUTTON_CLASS}>
          {MESSAGE.PROJECT_BOOK_NEXT}
        </button>
      </div>
    </div>
  );
}
