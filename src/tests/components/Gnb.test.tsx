import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router';
import Gnb from '../../components/common/Gnb';
import { MESSAGE } from '../../constants/Text';
import { IMAGE_INFO } from '../../constants/ImageInfo';
import { LINK } from '../../constants/HyperLink';

function renderGnb(props: Parameters<typeof Gnb>[0]) {
  return render(
    <MemoryRouter>
      <Gnb {...props} />
    </MemoryRouter>
  );
}

describe('Gnb 컴포넌트 테스트', () => {

  it('props로 받은 메뉴들을 렌더링하고, 올바른 앵커 링크(#)를 가져야 한다.', () => {
    // Given
    const testMenus = ['Profile', 'Skixll', 'Project', 'Contact'];

    // When
    renderGnb({ menus: testMenus });

    // Then
    testMenus.forEach((menuName) => {
      // 1. 메뉴 텍스트가 보이는지 확인
      const linkElement = screen.getByText(menuName);
      expect(linkElement).toBeInTheDocument();

      // 2. href 속성이 소문자 id 속성명으로 되어있는지 확인
      const expectedHref = `/#${menuName.toLowerCase()}`;
      expect(linkElement.closest('a')).toHaveAttribute('href', expectedHref);
    });
  });

  it('섹션 메뉴를 이어서 누르면 이동마다 다른 기록으로 남아야 한다. 같은 기록이면 스크롤 복원이 앞 섹션으로 되돌린다.', () => {
    const visited: string[] = [];
    function LocationProbe() {
      const { hash, key } = useLocation();
      visited.push(`${hash} ${key}`);
      return null;
    }
    render(
      <MemoryRouter>
        <Gnb menus={['Profile', 'Project']} />
        <LocationProbe />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByText('Profile'));
    fireEvent.click(screen.getByText('Project'));

    const [profile, project] = visited.slice(-2).map((entry) => entry.split(' '));
    expect([profile[0], project[0]]).toEqual(['#profile', '#project']);
    expect(profile[1]).not.toBe('default');
    expect(project[1]).not.toBe(profile[1]);
  });

  it('글 분류가 없으면 구분선과 분류 링크를 그리지 않는다.', () => {
    renderGnb({ menus: ['Profile'] });
    const nav = screen.getByRole('navigation', { name: MESSAGE.NAV_LABEL });
    expect(within(nav).getAllByRole('listitem')).toHaveLength(1);
  });

  it('글 분류는 구분선 뒤에 분류 목록 주소로 이어지고, 홈 밖에서는 섹션 메뉴가 홈의 위치로 간다.', () => {
    renderGnb({
      menus: ['Profile', 'Contact'],
      anchorPrefix: '/',
      categories: [{ path: '/retrospect', label: 'Retrospective' }, { path: '/study', label: 'Study' }],
    });

    expect(screen.getByText('Profile').closest('a')).toHaveAttribute('href', '/#profile');
    expect(screen.getByText('Retrospective').closest('a')).toHaveAttribute('href', '/retrospect');
    expect(screen.getByText('Study').closest('a')).toHaveAttribute('href', '/study');

    const nav = screen.getByRole('navigation', { name: MESSAGE.NAV_LABEL });
    const items = within(nav).getAllByRole('listitem', { hidden: true });
    // 섹션 2개, 구분선 1개, 분류 2개 순서
    expect(items).toHaveLength(5);
    expect(items[2]).toHaveAttribute('aria-hidden', 'true');
  });

  it('로고는 홈으로 가고, 외부 링크 세 개는 새 탭으로 열린다.', () => {
    renderGnb({ menus: ['Profile'] });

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

  it('메뉴 버튼을 누르면 메뉴가 열리고, 메뉴를 고르면 닫힌다.', () => {
    // Given
    renderGnb({ menus: ['Profile', 'Contact'] });
    const openButton = screen.getByRole('button', { name: MESSAGE.MENU_OPEN });
    expect(openButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).toBeNull();

    // When
    fireEvent.click(openButton);

    // Then: 메뉴가 열려 있는 동안 뒤 화면은 스크린리더에서 가려진다
    expect(openButton).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('dialog', { name: MESSAGE.NAV_LABEL });
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    const contactLink = within(menu).getByText('Contact');
    expect(contactLink.closest('a')).toHaveAttribute('href', '/#contact');

    // When
    fireEvent.click(contactLink);

    // Then
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('열린 메뉴는 닫기 버튼과 Esc로 닫히고, 포커스가 메뉴 버튼으로 돌아간다.', async () => {
    const user = userEvent.setup();
    renderGnb({ menus: ['Profile'] });
    const openButton = screen.getByRole('button', { name: MESSAGE.MENU_OPEN });

    await user.click(openButton);
    await user.click(screen.getByRole('button', { name: MESSAGE.MENU_CLOSE }));
    expect(screen.queryByRole('dialog')).toBeNull();

    await user.click(openButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(openButton).toHaveFocus());
  });

});
