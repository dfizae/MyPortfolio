import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProjectBook from '../../../pages/main/Projects/ProjectBook';
import { type Project } from '../../../constants/Projects';
import { MESSAGE } from '../../../constants/Text';

const mainProjects: Project[] = [
  { name: 'Alpha', period: '2026.01', mainTitle: '알파 소개', cases: [{ problem: '알파 문제', solution: '알파 해결' }], skill: ['React'], links: {} },
  { name: 'Beta', period: '2026.02', mainTitle: '베타 소개', cases: [{ problem: '베타 문제', solution: '베타 해결' }], skill: ['Vue 3'], links: {} },
];
const publishingProjects: Project[] = [
  { name: 'Gamma', period: '2025.01', mainTitle: '감마 소개', descriptions: ['감마 작업'], skill: ['HTML'], links: {} },
  { name: 'Delta', period: '2025.02', mainTitle: '델타 소개', descriptions: ['델타 작업'], skill: ['CSS'], links: {} },
];

// 책에는 지금 펼침만 그려진다. 글자가 화면에 있는지로 펼쳐져 있는지 본다.
// (테스트 환경에서는 책의 크기가 0이라 벗겨지는 동작 없이 바로 바뀐다.)
const isOpen = (text: string) => screen.queryByText(text) !== null;

describe('ProjectBook 컴포넌트 테스트', () => {

  it('첫 프로젝트가 펼쳐진 채로 시작하고, 이전 장으로 가는 모서리는 없어야 한다.', () => {
    // Given, When
    render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);

    // Then
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    expect(isOpen('Alpha')).toBe(true);
    expect(isOpen('알파 해결')).toBe(true);
    expect(isOpen('Beta')).toBe(false);
    expect(screen.queryByRole('button', { name: MESSAGE.PROJECT_BOOK_PREV })).toBeNull();
    expect(screen.getByRole('button', { name: MESSAGE.PROJECT_BOOK_NEXT })).toBeInTheDocument();
  });

  it('모서리를 건드리기 전에는 펼침을 잘라 내지 않아야 한다.', () => {
    // Given, When
    const { container } = render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);

    // Then: 책의 크기를 재기 전에 다각형으로 자르면 펼침이 통째로 안 보인다
    const clipped = [...container.querySelectorAll<HTMLElement>('*')].filter((element) => element.style.clipPath.includes('polygon'));
    expect(clipped).toHaveLength(0);
  });

  it('다음 장 모서리와 좌우 화살표 키로 한 장씩 넘어가고, 마지막 펼침에서는 다음 장 모서리가 없어야 한다.', () => {
    // Given
    render(<ProjectBook mainProjects={mainProjects} publishingProjects={publishingProjects} />);
    const book = screen.getByRole('region', { name: MESSAGE.PROJECT_BOOK_LABEL });
    const nextButton = screen.getByRole('button', { name: MESSAGE.PROJECT_BOOK_NEXT });

    // When
    fireEvent.click(nextButton);

    // Then
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    expect(isOpen('Beta')).toBe(true);
    expect(isOpen('베타 해결')).toBe(true);
    expect(isOpen('Alpha')).toBe(false);
    expect(screen.getByRole('button', { name: MESSAGE.PROJECT_BOOK_PREV })).toBeInTheDocument();

    // When
    fireEvent.keyDown(book, { key: 'ArrowRight' });

    // Then
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
    expect(isOpen('Gamma')).toBe(true);
    expect(isOpen('Delta')).toBe(true);
    expect(screen.queryByRole('button', { name: MESSAGE.PROJECT_BOOK_NEXT })).toBeNull();

    // When
    fireEvent.keyDown(book, { key: 'ArrowLeft' });

    // Then
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
  });
});
