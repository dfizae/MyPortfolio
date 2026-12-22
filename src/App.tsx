import Title from './pages/main/Title'
import Gnb from './components/common/Gnb'
import SectionBeads from './components/common/SectionBeads'
import Profile from './pages/main/Profile';
import Projects from './pages/main/Projects';
import Contact from './pages/main/Contact';
import Posts from './pages/main/Posts';
import Skills from './pages/main/Skills';
import type { PostSummary } from './constants/Posts';

import ScrollFadeIn from './components/common/ScrollFadeIn';
import useSmoothScroll from './hooks/useSmoothScroll';
import useBlogMenu from './hooks/useBlogMenu';
import { MESSAGE } from './constants/Text';
import { MAIN_ID } from './constants/Anchor';


type AppProps = { pinnedPosts: PostSummary[]; recentPosts: PostSummary[] };

// 홈 한 페이지: 헤더 아래에 Title, Profile, Posts, Skills, Projects, Contact 순서로 섹션을 쌓는다.
// Skills 섹션은 2026-12-01 Profile로 합쳤다가 2026-12-13에 다시 꺼냈다. 자리는 글 섹션 다음이다 (DESIGN.md §9 2026-11-23, 2026-12-13).
// 섹션 id는 오른쪽 섹션 비즈와 여닫는 창 메뉴의 앵커다. 위에 고정된 헤더에 가리지 않도록 헤더 높이만큼 scroll-mt를 둔다.
function App({ pinnedPosts, recentPosts }: AppProps) {
  // 첫 화면에서 아래로 스크롤하면 Profile까지 한 번에 내려간다
  useSmoothScroll('profile');
  const blog = useBlogMenu();

  return (
    <>
      <Gnb menus={MESSAGE.MENUS} blog={blog} />
      <SectionBeads menus={MESSAGE.MENUS} />

      {/* 본문으로 건너뛰는 링크의 도착점. tabIndex로 포커스를 받는다 (DESIGN.md §7) */}
      <main id={MAIN_ID} tabIndex={-1} className="scroll-mt-16 focus:outline-none">
      {/* 첫 화면은 등장 효과 없이 처음 받은 HTML에서 바로 보인다. ScrollFadeIn으로 감싸면 스크립트가 돌 때까지 투명하다 (DESIGN.md §9 2026-12-22) */}
      <div id="hero">
        <Title />
      </div>
       
      <div id="profile" className="scroll-mt-16">
        <Profile />
      </div>

      {/* 대표 글, 최근 글은 소개(Profile) 바로 아래. 글이 없으면 그리지 않는다 (DESIGN.md §9 2026-11-23) */}
      <div id="posts" className="scroll-mt-16">
        <Posts pinned={pinnedPosts} recent={recentPosts} />
      </div>
 
      <div id="skill" className="scroll-mt-16">
        <Skills />
      </div>

      {/* Projects는 모바일에서 뷰포트의 5배 이상 길어 섹션 래퍼 대신 카드 단위로 등장 (DESIGN.md §9 2026-08-21) */}
      <div id="project" className="scroll-mt-16">
        <Projects />
      </div>

      <div id="contact" className="scroll-mt-16">
        <ScrollFadeIn direction='down'>
            <Contact />
        </ScrollFadeIn>
      </div>
      </main>
    </>
  );
}

export default App