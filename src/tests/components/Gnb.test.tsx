import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router';
import Gnb from '../../components/common/Gnb';
import SectionBeads from '../../components/common/SectionBeads';
import { MESSAGE } from '../../constants/Text';
import { IMAGE_INFO } from '../../constants/ImageInfo';
import { LINK } from '../../constants/HyperLink';

const NO_POSTS = { postsLoaded: true, pinned: [], recent: [], categories: [] };
const BLOG = {
  postsLoaded: true,
  pinned: [{ slug: 'turn-server', title: '대표 글 제목' }],
  recent: [{ slug: 'react-state', title: '최근 글 제목' }],
  categories: [{ path: '/retrospect', label: 'Retrospective' }],
};

function renderGnb(props: Partial<Parameters<typeof Gnb>[0]> = {}) {
  return render(
    <MemoryRouter>
      <Gnb blog={NO_POSTS} {...props} />
    </MemoryRouter>
  );
}

function openPanel() {
  fireEvent.click(screen.getByRole('button', { name: MESSAGE.MENU_OPEN }));
  return screen.getByRole('dialog', { name: MESSAGE.NAV_LABEL });
}

describe('Gnb 컴포넌트 테스트', () => {
  it('로고는 홈으로 가고, 외부 링크 세 개는 새 탭으로 열린다.', () => {
    renderGnb();

    expect(screen.getByText(MESSAGE.TITLE).closest('a')).toHaveAttribute('href', '/');

    const externalLinks = [
      [IMAGE_INFO.GITHUB_ALT, LINK.LINK_GITHUB],
      [IMAGE_INFO.VELOG_ALT, LINK.LINK_VELOG],
      [IMAGE_INFO.NBLOG_ALT, LINK.LINK_NBLOG],
    ];
    for (const [alt, href] of externalLinks) {
      const link = screen.getByAltText(alt).closest('a');
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('창에는 대표 글, 최근 글, 글 분류와 블로그 가기가 있고, 고르면 닫힌다.', () => {
    renderGnb({ blog: BLOG });
    const panel = openPanel();

    const links = [
      ['대표 글 제목', '/posts/turn-server'],
      ['최근 글 제목', '/posts/react-state'],
      ['Retrospective', '/retrospect'],
      [MESSAGE.TITLE_CTA, '/blog'],
    ];
    for (const [name, href] of links) {
      expect(within(panel).getByRole('link', { name })).toHaveAttribute('href', href);
    }
    expect(within(panel).queryByText(MESSAGE.POSTS_EMPTY)).toBeNull();

    fireEvent.click(within(panel).getByRole('link', { name: '최근 글 제목' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('공개한 글이 없으면 없다고 알리고 빈 묶음은 그리지 않는다.', () => {
    renderGnb();
    const panel = openPanel();

    expect(within(panel).getByText(MESSAGE.POSTS_EMPTY)).toBeInTheDocument();
    expect(within(panel).queryByText(MESSAGE.POSTS_RECENT_TITLE)).toBeNull();
    expect(within(panel).queryByText(MESSAGE.NAV_CATEGORIES)).toBeNull();
    expect(within(panel).getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '/blog');
  });

  it('글 목록을 받지 못했으면 글이 없다고 알리지 않고, 블로그 가기는 그대로 둔다.', () => {
    renderGnb({ blog: { ...NO_POSTS, postsLoaded: false } });
    const panel = openPanel();

    expect(within(panel).queryByText(MESSAGE.POSTS_EMPTY)).toBeNull();
    expect(within(panel).getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '/blog');
  });

  it('창에는 홈 섹션으로 가는 메뉴를 두지 않는다.', () => {
    renderGnb({ blog: BLOG });
    const panel = openPanel();

    expect(within(panel).queryByText(MESSAGE.NAV_SECTIONS)).toBeNull();
    for (const menu of MESSAGE.MENUS) {
      expect(within(panel).queryByRole('link', { name: menu })).toBeNull();
    }
  });

  it('열린 창은 닫기 버튼과 Esc로 닫히고, 포커스가 창 버튼으로 돌아간다.', async () => {
    const user = userEvent.setup();
    renderGnb();
    const openButton = screen.getByRole('button', { name: MESSAGE.MENU_OPEN });
    expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(openButton);
    expect(openButton).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: MESSAGE.MENU_CLOSE }));
    expect(screen.queryByRole('dialog')).toBeNull();

    await user.click(openButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(openButton).toHaveFocus());
  });
});

describe('SectionBeads 컴포넌트 테스트', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('섹션 메뉴를 이어서 누르면 이동마다 다른 기록으로 남아야 한다. 같은 기록이면 스크롤 복원이 앞 섹션으로 되돌린다.', () => {
    const visited: string[] = [];
    function LocationProbe() {
      const { hash, key } = useLocation();
      visited.push(`${hash} ${key}`);
      return null;
    }
    render(
      <MemoryRouter>
        <SectionBeads menus={['Profile', 'Project']} />
        <LocationProbe />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole('link', { name: 'Profile' }));
    fireEvent.click(screen.getByRole('link', { name: 'Project' }));

    const [profile, project] = visited.slice(-2).map((entry) => entry.split(' '));
    expect([profile[0], project[0]]).toEqual(['#profile', '#project']);
    expect(profile[1]).not.toBe('default');
    expect(project[1]).not.toBe(profile[1]);
  });

  it('화면 가운데에 걸친 섹션의 구슬만 현재 위치로 표시한다.', () => {
    // Given: 관찰 콜백을 직접 부를 수 있는 IntersectionObserver
    let notify: (id: string, isIntersecting: boolean) => void = () => {};
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
        notify = (id, isIntersecting) => act(() => callback([{ isIntersecting, target: document.getElementById(id)! }]));
      }
      observe() {}
      disconnect() {}
    });
    render(
      <MemoryRouter>
        <SectionBeads menus={['Profile', 'Contact']} />
        <div id="profile" />
        <div id="posts" />
        <div id="contact" />
      </MemoryRouter>
    );
    const currentNames = () =>
      screen.getAllByRole('link').filter((link) => link.hasAttribute('aria-current')).map((link) => link.textContent);
    // 처음에는 첫 화면이다
    expect(currentNames()).toEqual([MESSAGE.MENU_HERO]);

    // When, Then
    notify('profile', true);
    expect(currentNames()).toEqual(['Profile']);
    notify('contact', true);
    notify('profile', false);
    expect(currentNames()).toEqual(['Contact']);
    notify('contact', false);
    notify('posts', true);
    expect(currentNames()).toEqual([]); // 글 섹션은 구슬이 없다
  });
});
