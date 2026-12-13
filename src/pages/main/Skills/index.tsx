import { useState } from "react";
import { SKILLS, SKILL_FILTERS, SKILL_GROUP_LABELS, type Skill, type SkillFilter } from "../../../constants/Skills";
import { MESSAGE } from "../../../constants/Text";
import AnimatedLetters from "../../../components/common/AnimatedLetters";
import ScrollFadeIn from "../../../components/common/ScrollFadeIn";

const FILTER_CLASS =
  "px-2 py-1.5 text-xs font-bold tracking-widest uppercase md:px-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";
// 타일 목록 둘(보이는 목록, 높이를 잡는 목록)이 같은 칸에 겹쳐 놓이도록 칸 위치까지 함께 둔다.
// 칸 수는 너비에 맞춰 정해진다: 타일 하나가 적어도 spacing 32만큼은 되게 채운다 (1280 이상 여덟 칸, 1024 여섯 칸, 768 네 칸, 390 두 칸).
const TILE_LIST_CLASS = "col-start-1 row-start-1 grid-cols-[repeat(auto-fill,minmax(--spacing(32),1fr))] content-start gap-3";

// 기술 타일: 위에 로고와 번호, 아래에 기술 이름과 분류.
// 커서를 올리면 타일이 살짝 뜨고, 테두리와 아래 띠가 그 기술의 색(skill.accent가 정하는 --tile-accent)으로 바뀐다.
// 로고는 마우스를 쓰는 화면에서만 회색으로 두었다가 커서를 올리면 제 색을 낸다. 터치 화면에는 hover가 없어 처음부터 제 색이다.
function SkillTile({ skill, order }: { skill: Skill; order: number }) {
  return (
    <li
      className={`group relative flex min-h-32 flex-col justify-between gap-3 overflow-hidden border border-line bg-surface p-4 text-ink lg:p-3 transition duration-200 before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-(--tile-accent) before:transition-[height] before:duration-200 hover:border-(--tile-accent) hover:shadow-lg hover:before:h-1 motion-safe:hover:-translate-y-1 ${skill.accent}`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* 기술 이름이 바로 아래에 있어 로고는 장식으로 둔다. */}
        <img
          src={skill.icon}
          alt=""
          loading="lazy"
          className="size-9 object-contain transition duration-200 pointer-fine:opacity-85 pointer-fine:grayscale pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:grayscale-0"
        />
        {/* 목록이 이미 순서를 알려 주므로 번호는 읽지 않게 한다. */}
        <span aria-hidden="true" className="text-xs font-bold tracking-widest text-ink-muted tabular-nums">
          {String(order).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-lg leading-tight font-extrabold lg:text-base">{skill.name}</p>
        <p className="text-xs font-bold tracking-widest text-ink-muted uppercase">{SKILL_GROUP_LABELS[skill.group]}</p>
      </div>
    </li>
  );
}

// Skills 섹션: 윗줄 왼쪽에 제목, 오른쪽에 All / Frontend / Backend / Tool 필터, 그 아래 밑줄을 긋고 기술 타일을 격자로 놓는다.
// All일 때도 큰 화면에서 한 화면에 들어오도록 넓은 칸(max-w-7xl)에 여덟 칸 세 줄로 놓는다 (2026-12-13 사용자 요청).
// 배치와 타일 모양은 okojins.com의 기술 영역을 따랐고 색, 글꼴, 문구는 이 사이트의 것을 쓴다 (2026-12-13 사용자 요청, DESIGN.md §9).
// 목록이 화면보다 길 수 있어 등장 애니메이션은 제목에만 건다 (§9 2026-08-21).
export default function Skills() {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const skills = SKILLS.filter((skill) => filter === "all" || skill.group === filter);

  return (
    <section className="flex w-full flex-col items-center justify-center bg-canvas p-4 md:py-24 lg:min-h-screen lg:pt-6 lg:pb-22">
      <div className="flex w-full max-w-7xl flex-col gap-8 md:px-8">
        <div className="flex flex-col gap-4 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
          <ScrollFadeIn direction="down">
            <AnimatedLetters text={MESSAGE.SKILLS_SECTION_TITLE} className="text-4xl font-bold text-ink lg:text-5xl" />
          </ScrollFadeIn>

          <div role="group" aria-label={MESSAGE.SKILLS_FILTER_LABEL} className="flex flex-wrap gap-1.5 self-start border border-line bg-surface p-1 md:self-auto">
            {SKILL_FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`${FILTER_CLASS} ${filter === id ? "bg-ink text-canvas" : "text-ink-muted hover:text-ink"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid w-full">
          {/* lg 이상에서는 섹션이 화면 가운데에 놓여서, 필터를 바꿔 목록이 짧아지면 제목과 필터가 위아래로 움직인다.
              전체 목록을 보이지 않게 같은 칸에 깔아 높이를 잡아 둔다. */}
          <ul aria-hidden="true" className={`invisible hidden lg:grid ${TILE_LIST_CLASS}`}>
            {SKILLS.map((skill, index) => (
              <SkillTile key={skill.name} skill={skill} order={index + 1} />
            ))}
          </ul>
          <ul aria-label={MESSAGE.SKILLS_LIST_LABEL} className={`grid ${TILE_LIST_CLASS}`}>
            {skills.map((skill, index) => (
              <SkillTile key={skill.name} skill={skill} order={index + 1} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
