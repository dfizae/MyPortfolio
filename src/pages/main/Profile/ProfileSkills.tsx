import { category, skillData } from "../../../constants/Skills";

// 프로필 카드의 기술 스택: 분류마다 한 줄, 기술은 아이콘을 붙인 작은 칩으로 한꺼번에 보인다. 칩 바탕은 그 기술의 색이다(프로젝트 칩과 같다).
// lg 미만에서는 오른쪽 칸이 좁아 분류 이름을 칩 위에 둔다.
// 예전 Skills 섹션의 분류 탭을 대신한다. 탭은 한 번에 한 분류만 보여 줘서 화면 하나에 기술 몇 개만 남았다 (2026-12-01, DESIGN.md §9).
export default function ProfileSkills() {
  return (
    <dl className="flex flex-col gap-3 lg:gap-2">
      {category.map((name) => (
        <div key={name} className="flex flex-col gap-2 lg:flex-row lg:gap-4">
          <dt className="shrink-0 text-sm font-semibold text-ink-muted lg:w-24 lg:pt-1">{name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {skillData[name].map((skill) => (
                <li key={skill.name} className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-sm text-ink ${skill.tint}`}>
                  {/* 기술 이름이 바로 옆에 있어 아이콘은 장식으로 둔다. */}
                  <img src={skill.icon} alt="" loading="lazy" className="size-4" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
