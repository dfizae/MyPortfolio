import { SKILLS, SKILL_GROUPS } from "../../../constants/Skills";
import { MESSAGE } from "../../../constants/Text";
import AnimatedLetters from "../../../components/common/AnimatedLetters";
import ScrollFadeIn from "../../../components/common/ScrollFadeIn";
import LottieIcon from "../../../components/common/LottieIcon";
import SkillChip from "../../../components/common/SkillChip";
import skillsAnimationData from "../../../assets/lottie/skills-icon.json";

// Skills 섹션: 제목 아래에 Frontend, Backend, Tool을 한 줄씩 두고, 줄마다 왼쪽에 분류 이름, 오른쪽에 기술 칩을 놓는다.
// lg 이상에서는 다른 섹션처럼 한 화면 가운데에 놓는다. 아래 여백을 헤더 높이만큼 더 준다.
// 칩은 Projects의 기술 칩과 같은 컴포넌트다. 기술이 한눈에 다 보여 필터는 두지 않는다 (DESIGN.md §7 Skills 섹션).
export default function Skills() {
  return (
    <section className="flex w-full flex-col items-center justify-center bg-canvas px-4 py-16 md:py-24 lg:min-h-screen lg:pt-6 lg:pb-22">
      <div className="flex w-full max-w-6xl flex-col gap-4 md:px-8 lg:px-6">
        <ScrollFadeIn direction="down" className="flex items-center gap-4">
          <LottieIcon animationData={skillsAnimationData} className="w-20 h-20 md:w-24 md:h-24 lg:w-12 lg:h-12" />
          <AnimatedLetters text={MESSAGE.SKILLS_SECTION_TITLE} className="text-4xl font-bold text-ink lg:text-5xl" />
        </ScrollFadeIn>

        <div className="flex flex-col gap-8">
          {SKILL_GROUPS.map(({ id, label }) => (
            <div key={id} className="grid gap-4 md:grid-cols-4">
              <div aria-hidden="true" className="mb-4 h-px bg-line md:col-span-full" />
              <h3 id={`skills-${id}`} className="text-2xl leading-10 font-bold text-ink">{label}</h3>
              <ul aria-labelledby={`skills-${id}`} className="flex flex-wrap content-start gap-3 md:col-span-3">
                {SKILLS.filter((skill) => skill.group === id).map(({ name, icon, tint }) => (
                  <SkillChip key={name} name={name} icon={icon} tint={tint} size="md" />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
