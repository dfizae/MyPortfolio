import ProjectCard from "./ProjectCard";
import ProjectBook from "./ProjectBook";
import { mainProjects, publishingProjects } from "../../../constants/Projects";
import { MESSAGE } from "../../../constants/Text";
import AnimatedLetters from "../../../components/common/AnimatedLetters";
import ScrollFadeIn from "../../../components/common/ScrollFadeIn";
import LottieIcon from "../../../components/common/LottieIcon";
import skillsAnimationData from "../../../assets/lottie/projects-icon.json"


// 앱·웹 프로젝트를 먼저, 퍼블리싱 4종은 그 뒤 묶음으로 (DESIGN.md §9 2026-10-12).
// lg 이상은 넘겨 보는 책으로, 그 아래는 세로 카드 목록으로 보여 준다 (DESIGN.md §9 2026-11-30).
// 섹션이 뷰포트보다 훨씬 길어 등장 애니메이션은 카드 단위로 건다 (DESIGN.md §9 2026-08-21).
export default function Projects() {
  return (
    <>
      {/* lg 이상에서는 제목, 책, 버튼이 한 화면 가운데에 들어오게 한다. 아래 여백을 헤더 높이만큼 더 줘서 헤더 밑 영역의 가운데에 맞춘다. */}
      <section className="w-full flex flex-col gap-8 lg:gap-10 justify-center items-center p-4 md:py-24 lg:min-h-screen lg:pt-6 lg:pb-22 bg-canvas">
        {/* 섹션 제목 */}
        <ScrollFadeIn direction='down' className="flex gap-4 justify-center items-center">
          <LottieIcon animationData={skillsAnimationData} className="w-20 h-20 md:w-24 md:h-24 lg:w-12 lg:h-12"/>
          <AnimatedLetters text="Projects" className="text-4xl lg:text-5xl font-bold text-ink text-center" />
        </ScrollFadeIn>
        {/* lg 이상: 넘겨 보는 책 */}
        <ScrollFadeIn direction='down' className="hidden w-full justify-center px-8 lg:flex">
          <ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />
        </ScrollFadeIn>

        {/* lg 미만: 앱·웹 프로젝트 카드 */}
        <div className="grid grid-cols-1 justify-items-center gap-8 w-full max-w-6xl px-8 lg:hidden">
          {mainProjects.map((project) => (
            <ScrollFadeIn key={project.name} direction='down' className="w-full flex justify-center">
              <ProjectCard project={project} />
            </ScrollFadeIn>
          ))}
        </div>

        {/* lg 미만: 웹 퍼블리싱 묶음 (제목, 카드) */}
        <ScrollFadeIn direction='down' className="flex flex-col items-center gap-2 w-full max-w-6xl px-8 text-center lg:hidden">
          <h3 className="text-2xl font-bold text-ink">{MESSAGE.PROJECT_PUBLISHING_TITLE}</h3>
          <p className="text-ink-muted">{MESSAGE.PROJECT_PUBLISHING_DESC}</p>
        </ScrollFadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 justify-items-center gap-8 w-full max-w-6xl px-8 lg:hidden">
          {publishingProjects.map((project) => (
            <ScrollFadeIn key={project.name} direction='down' className="w-full flex justify-center">
              <ProjectCard project={project} />
            </ScrollFadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
