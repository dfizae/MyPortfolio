import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProjectBook from '../../../pages/main/Projects/ProjectBook';
import { type Project } from '../../../constants/Projects';
import { MESSAGE } from '../../../constants/Text';
import { IMAGE_INFO } from '../../../constants/ImageInfo';

const mainProjects: Project[] = [
  { name: 'Alpha', period: '2026.01', mainTitle: '알파 소개', cases: [{ problem: '알파 문제', solution: '알파 해결' }], skill: ['React'], links: {} },
  { name: 'Beta', period: '2026.02', mainTitle: '베타 소개', cases: [{ problem: '베타 문제', solution: '베타 해결' }], skill: ['Vue 3'], links: {} },
];
const publishingProjects: Project[] = [
  { name: 'Gamma', period: '2025.01', mainTitle: '감마 소개', descriptions: ['감마 작업'], skill: ['HTML'], links: {} },
  { name: 'Delta', period: '2025.02', mainTitle: '델타 소개', descriptions: ['델타 작업'], skill: ['CSS'], links: {} },
];

// 책에는 지금 펼침만 그려진다. 글자가 화면에 있는지로 펼쳐져 있는지 본다.
const isOpen = (text: string) => screen.queryByText(text) !== null;

// 오른쪽 칸에는 소개 면과 사례 면이 겹쳐 있다. 지금 보이지 않는 면은 inert로 막혀 있다.
const isShownFace = (text: string) => screen.getByText(text).closest('[inert]') === null;

// 이름으로 찾는 버튼: 넘기는 버튼(이전 장, 다음 장)과 진행 막대의 칸(펼침의 프로젝트 이름).
// 넘기는 버튼은 넘길 수 없는 쪽에서도 사라지지 않고 aria-disabled로 막힌다.
const turnButton = (name: string) => screen.getByRole('button', { name });

// 진행 막대에서 채워진 칸의 수.
const filledSegments = (container: HTMLElement) => container.querySelectorAll('[data-filled="true"]').length;

describe('ProjectBook 컴포넌트 테스트', () => {

  it('첫 프로젝트가 펼쳐진 채로 시작하고, 이전 장 버튼은 막혀 있어야 한다.', () => {
    // Given, When
    const { container } = render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);

    // Then
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    expect(isOpen('Alpha')).toBe(true);
    expect(isOpen('알파 해결')).toBe(true);
    expect(isOpen('Beta')).toBe(false);
    expect(turnButton(MESSAGE.PROJECT_BOOK_PREV)).toHaveAttribute('aria-disabled', 'true');
    expect(turnButton(MESSAGE.PROJECT_BOOK_NEXT)).toHaveAttribute('aria-disabled', 'false');
    expect(filledSegments(container)).toBe(1);
  });

  it('다음 장 버튼과 좌우 화살표 키로 한 장씩 넘어가고, 마지막 펼침에서는 다음 장 버튼이 막혀야 한다.', () => {
    // Given
    const { container } = render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);
    const book = screen.getByRole('region', { name: MESSAGE.PROJECT_BOOK_LABEL });

    // When
    fireEvent.click(turnButton(MESSAGE.PROJECT_BOOK_NEXT));

    // Then
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    expect(isOpen('Beta')).toBe(true);
    expect(isOpen('베타 해결')).toBe(true);
    expect(isOpen('Alpha')).toBe(false);
    expect(turnButton(MESSAGE.PROJECT_BOOK_PREV)).toHaveAttribute('aria-disabled', 'false');
    expect(filledSegments(container)).toBe(2);

    // When
    fireEvent.keyDown(book, { key: 'ArrowRight' });

    // Then
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
    expect(isOpen('Gamma')).toBe(true);
    expect(isOpen('Delta')).toBe(true);
    expect(turnButton(MESSAGE.PROJECT_BOOK_NEXT)).toHaveAttribute('aria-disabled', 'true');
    expect(filledSegments(container)).toBe(3);

    // When: 막힌 버튼은 눌러도 넘어가지 않는다
    fireEvent.click(turnButton(MESSAGE.PROJECT_BOOK_NEXT));

    // Then
    expect(screen.getByText('3 / 3')).toBeInTheDocument();

    // When
    fireEvent.keyDown(book, { key: 'ArrowLeft' });

    // Then
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    expect(filledSegments(container)).toBe(2);
  });

  it('진행 막대의 칸을 누르면 그 펼침으로 바로 가고, 지금 펼침의 칸에 aria-current가 붙어야 한다.', () => {
    // Given
    const { container } = render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);

    // Then
    expect(turnButton('Alpha')).toHaveAttribute('aria-current', 'true');

    // When: 마지막 펼침(퍼블리싱)의 칸을 누른다
    fireEvent.click(turnButton(MESSAGE.PROJECT_PUBLISHING_TITLE));

    // Then
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
    expect(isOpen('Gamma')).toBe(true);
    expect(isOpen('Alpha')).toBe(false);
    expect(filledSegments(container)).toBe(3);
    expect(turnButton(MESSAGE.PROJECT_PUBLISHING_TITLE)).toHaveAttribute('aria-current', 'true');
    expect(turnButton('Alpha')).not.toHaveAttribute('aria-current');

    // When: 첫 펼침의 칸을 누른다
    fireEvent.click(turnButton('Alpha'));

    // Then
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    expect(isOpen('Alpha')).toBe(true);
    expect(filledSegments(container)).toBe(1);
  });

  it('오른쪽 칸은 소개로 시작하고, 누르면 문제 해결 사례로 바뀌며 다시 누르면 소개로 돌아와야 한다.', () => {
    // Given
    render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);
    const panelButton = screen.getByRole('button', { name: MESSAGE.PROJECT_CASES_TITLE });

    // Then: 처음에는 소개 면
    expect(panelButton).toHaveAttribute('aria-pressed', 'false');
    expect(isShownFace('알파 소개')).toBe(true);
    expect(isShownFace('알파 해결')).toBe(false);

    // When
    fireEvent.click(panelButton);

    // Then
    expect(panelButton).toHaveAttribute('aria-pressed', 'true');
    expect(isShownFace('알파 소개')).toBe(false);
    expect(isShownFace('알파 해결')).toBe(true);

    // When
    fireEvent.click(panelButton);

    // Then
    expect(panelButton).toHaveAttribute('aria-pressed', 'false');
    expect(isShownFace('알파 소개')).toBe(true);
  });

  it('사례를 보다가 장을 넘기면 다음 프로젝트의 칸은 소개로 시작해야 한다.', () => {
    // Given
    render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);
    fireEvent.click(screen.getByRole('button', { name: MESSAGE.PROJECT_CASES_TITLE }));

    // When
    fireEvent.click(screen.getByRole('button', { name: MESSAGE.PROJECT_BOOK_NEXT }));

    // Then
    expect(screen.getByRole('button', { name: MESSAGE.PROJECT_CASES_TITLE })).toHaveAttribute('aria-pressed', 'false');
    expect(isShownFace('베타 소개')).toBe(true);
    expect(isShownFace('베타 해결')).toBe(false);
  });

  it('링크는 소개 면과 사례 면 어느 쪽에서도 막히지 않아야 한다.', () => {
    // Given
    const withLink: Project = { ...mainProjects[0], links: { github: 'https://example.com/alpha' } };
    render(<ProjectBook mainProjects={[withLink, mainProjects[1]]} publishingProjects={publishingProjects} />);
    const isLinkUsable = () => screen.getByRole('link', { name: IMAGE_INFO.PROJECT_GITHUB_ALT }).closest('[inert]') === null;

    // Then
    expect(screen.getByRole('link', { name: IMAGE_INFO.PROJECT_GITHUB_ALT })).toHaveAttribute('href', 'https://example.com/alpha');
    expect(isLinkUsable()).toBe(true);

    // When
    fireEvent.click(screen.getByRole('button', { name: MESSAGE.PROJECT_CASES_TITLE }));

    // Then
    expect(isLinkUsable()).toBe(true);
  });

  it('왼쪽 장에는 화면 이미지를 놓고, 화면 이미지가 없으면 로고를 장식으로 둬야 한다.', () => {
    // Given
    const withScreens: Project = { ...mainProjects[0], logo: '/alpha-logo.png', screens: ['/alpha-1.png', '/alpha-2.png'] };
    const withLogoOnly: Project = { ...mainProjects[1], logo: '/beta-logo.png' };

    // When
    const { container } = render(<ProjectBook mainProjects={[withScreens, withLogoOnly]} publishingProjects={publishingProjects} />);

    // Then: 화면 이미지가 있으면 순번이 붙은 alt로 그리고, 로고는 오른쪽 칸에만 둔다
    expect(screen.getByAltText(`Alpha ${IMAGE_INFO.PROJECT_SCREEN_ALT} 1`)).toHaveAttribute('src', '/alpha-1.png');
    expect(screen.getByAltText(`Alpha ${IMAGE_INFO.PROJECT_SCREEN_ALT} 2`)).toHaveAttribute('src', '/alpha-2.png');
    expect(container.querySelectorAll('img[src="/alpha-logo.png"]')).toHaveLength(1);

    // When
    fireEvent.click(screen.getByRole('button', { name: MESSAGE.PROJECT_BOOK_NEXT }));

    // Then: 화면 이미지가 없으면 왼쪽 장에 로고가 alt 없이 한 번 더 나온다
    const betaLogos = [...container.querySelectorAll('img[src="/beta-logo.png"]')];
    expect(betaLogos.map((logo) => logo.getAttribute('alt'))).toEqual(['', 'Beta 로고']);
  });
});
