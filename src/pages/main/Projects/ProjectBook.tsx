import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { flushSync } from "react-dom";
import { animate, frame, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { Project } from "../../../constants/Projects";
import { MESSAGE } from "../../../constants/Text";
import { IMAGE_INFO } from "../../../constants/ImageInfo";
import { getPeelPolygons, toClipPath } from "../../../utils/peel";
import type { PeelCorner } from "../../../utils/peel";
import ProjectMeta, { ProjectLinks, ProjectSkills } from "./ProjectMeta";

// 한 장을 다 벗겨 내는 시간, 모서리를 살짝 들었다 놓는 시간(초), 커서를 올렸을 때 들리는 길이(px) (DESIGN.md §5 책장 벗기기).
const PEEL_SECONDS = 0.7;
const HINT_SECONDS = 0.2;
const HINT_DISTANCE = 56;

const PAGE_CLASS = "relative flex w-1/2 flex-col gap-4 bg-surface p-6 text-ink";

// 왼쪽 장: 프로젝트 화면을 놓는 자리. 화면 이미지가 아직 없는 프로젝트는 로고를 크게 둔다.
function ScreenPage({ project }: { project: Project }) {
  const screens = project.screens ?? [];

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center gap-4 rounded-2xl bg-canvas p-6">
      {screens.map((screen, i) => (
        <img
          key={screen}
          src={screen}
          alt={`${project.name} ${IMAGE_INFO.PROJECT_SCREEN_ALT} ${i + 1}`}
          loading="lazy"
          className="h-full min-w-0 flex-1 object-contain"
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

type Spread = { key: string; left: ReactNode; right: ReactNode };

// 펼침 한 장: 왼쪽 장, 오른쪽 장, 가운데 책등 선.
function SpreadSheet({ spread }: { spread: Spread }) {
  return (
    <div className="absolute inset-0 flex">
      <div className={PAGE_CLASS}>{spread.left}</div>
      <div className={PAGE_CLASS}>{spread.right}</div>
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-line" />
    </div>
  );
}

// 지금 벗기고 있는 모서리와, 그 아래에서 드러날 펼침.
type Peel = { corner: PeelCorner; target: number };
type ProjectBookProps = { mainProjects: Project[]; publishingProjects: Project[] };

// 프로젝트를 책처럼 넘겨 보는 묶음 (lg 이상). 펼침 하나에 프로젝트 하나(왼쪽 장은 화면, 오른쪽 장은 내용 칸), 마지막 펼침에 퍼블리싱 작업을 둔다.
// 첫 프로젝트가 펼쳐진 채로 시작한다. 아래 모서리에 커서를 올리면 장이 살짝 벗겨지고, 누르면 대각선으로 다 벗겨지며
// 그 아래의 펼침이 드러난다. 좌우 화살표 키로도 넘긴다 (DESIGN.md §7 프로젝트 책, §9 2026-11-30).
export default function ProjectBook({ mainProjects, publishingProjects }: ProjectBookProps) {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [peel, setPeel] = useState<Peel | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const bookSize = useRef({ width: 0, height: 0 });
  const peelCorner = useRef<PeelCorner>("right");
  const isTurning = useRef(false);
  const reducesMotion = useReducedMotion();

  // 모서리에서 접는 선까지의 거리(px). 0이면 붙어 있고, 책의 대각선 길이면 다 벗겨진 것이다.
  const distance = useMotionValue(0);
  const polygonsAt = (value: number) => getPeelPolygons(bookSize.current.width, bookSize.current.height, peelCorner.current, value);
  // 벗기지 않을 때는 자르지 않는다. 책의 크기는 모서리를 건드릴 때 처음 재므로, 그 전에 다각형으로 자르면
  // 크기 0짜리 다각형이 되어 펼침이 통째로 안 보인다.
  const keptClip = useTransform(distance, (value) => (value <= 0 ? "none" : toClipPath(polygonsAt(value).kept)));
  const flapClip = useTransform(distance, (value) => toClipPath(polygonsAt(value).flap));

  const publishingHalf = Math.ceil(publishingProjects.length / 2);
  const spreads: Spread[] = [
    ...mainProjects.map((project) => ({
      key: project.name,
      left: <ScreenPage project={project} />,
      // 장을 넘기면 칸이 소개 면으로 돌아가도록 프로젝트마다 새로 만든다.
      right: <ProjectPanel key={project.name} project={project} />,
    })),
    {
      key: "publishing",
      left: <PublishingPage projects={publishingProjects.slice(0, publishingHalf)} withHeading />,
      right: <PublishingPage projects={publishingProjects.slice(publishingHalf)} />,
    },
  ];
  const lastIndex = spreads.length - 1;
  const targetOf = (corner: PeelCorner) => spreadIndex + (corner === "right" ? 1 : -1);

  // 책의 크기를 재고 대각선 길이를 돌려준다. 벗겨지는 모양은 이 크기로 계산한다.
  const measureDiagonal = () => {
    const box = bookRef.current?.getBoundingClientRect();
    bookSize.current = { width: box?.width ?? 0, height: box?.height ?? 0 };
    return Math.hypot(bookSize.current.width, bookSize.current.height);
  };

  const liftCorner = (corner: PeelCorner) => {
    if (reducesMotion || isTurning.current) return;
    measureDiagonal();
    peelCorner.current = corner;
    setPeel({ corner, target: targetOf(corner) });
    animate(distance, HINT_DISTANCE, { duration: HINT_SECONDS, ease: "easeOut" });
  };

  const dropCorner = () => {
    if (isTurning.current) return;
    animate(distance, 0, {
      duration: HINT_SECONDS,
      ease: "easeOut",
      onComplete: () => {
        if (!isTurning.current) setPeel(null);
      },
    });
  };

  const turn = (corner: PeelCorner) => {
    const target = targetOf(corner);
    if (target < 0 || target > lastIndex || isTurning.current) return;
    const diagonal = measureDiagonal();
    if (reducesMotion || diagonal === 0) {
      distance.jump(0);
      setSpreadIndex(target);
      setPeel(null);
      return;
    }
    // 다 벗겨진 뒤: 펼침을 먼저 바꾸고 거리를 되돌린다. 순서가 바뀌면 벗겨진 장이 한 순간 다시 보인다.
    // 되돌린 거리는 다음 화면에서야 잘린 모양에 반영된다. 그때까지 새 펼침은 다 잘린 채라서,
    // 아래에 깔린 펼침을 같이 걷으면 한 화면 동안 책이 비어 번쩍인다. 잘린 모양이 풀린 뒤에 걷는다.
    const showTarget = () => {
      flushSync(() => setSpreadIndex(target));
      distance.jump(0);
      frame.postRender(() => {
        setPeel(null);
        isTurning.current = false;
      });
    };
    isTurning.current = true;
    peelCorner.current = corner;
    setPeel({ corner, target });
    animate(distance, diagonal, { duration: PEEL_SECONDS, ease: "easeInOut", onComplete: showTarget });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") turn("right");
    if (event.key === "ArrowLeft") turn("left");
  };

  const corners: { corner: PeelCorner; label: string; sideClass: string }[] = [
    { corner: "left", label: MESSAGE.PROJECT_BOOK_PREV, sideClass: "left-0 rounded-bl-2xl" },
    { corner: "right", label: MESSAGE.PROJECT_BOOK_NEXT, sideClass: "right-0 rounded-br-2xl" },
  ];

  return (
    <div
      role="region"
      aria-label={MESSAGE.PROJECT_BOOK_LABEL}
      onKeyDown={handleKeyDown}
      className="relative w-full max-w-5xl"
    >
      {/* 지금 위치. 책의 오른쪽 위, 섹션 제목과 같은 줄에 둔다 (제목과 책 사이 40px + 제목 줄 48px의 가운데). */}
      <p aria-live="polite" className="absolute bottom-full right-0 mb-13 text-ink-muted">
        {spreadIndex + 1} / {spreads.length}
      </p>

      <div ref={bookRef} className="relative h-116 w-full overflow-hidden rounded-2xl shadow-lg">
        {/* 벗겨지는 동안에만 아래에 깔리는 펼침 */}
        {peel && (
          <div inert aria-hidden="true">
            <SpreadSheet spread={spreads[peel.target]} />
          </div>
        )}

        {/* 지금 펼침. 벗겨진 만큼 잘려 보인다. */}
        <motion.div style={{ clipPath: keptClip }} className="absolute inset-0">
          <SpreadSheet spread={spreads[spreadIndex]} />
        </motion.div>

        {/* 접혀 넘어온 장의 뒷면 */}
        {peel && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 drop-shadow-lg">
            <motion.div style={{ clipPath: flapClip }} className="absolute inset-0 bg-canvas" />
          </div>
        )}

        {/* 넘길 수 있는 쪽의 아래 모서리. 평소에는 보이지 않고, 커서를 올리거나 포커스가 가면 장이 살짝 벗겨진다. */}
        {corners
          .filter(({ corner }) => targetOf(corner) >= 0 && targetOf(corner) <= lastIndex)
          .map(({ corner, label, sideClass }) => (
            <button
              key={corner}
              type="button"
              aria-label={label}
              onClick={() => turn(corner)}
              onPointerEnter={(event: PointerEvent<HTMLButtonElement>) => {
                if (event.pointerType === "mouse") liftCorner(corner);
              }}
              onPointerLeave={dropCorner}
              onFocus={() => liftCorner(corner)}
              onBlur={dropCorner}
              className={`absolute bottom-0 z-10 size-16 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${sideClass}`}
            />
          ))}
      </div>
    </div>
  );
}
