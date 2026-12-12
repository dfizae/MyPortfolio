import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { MemoryRouter } from 'react-router';
import Title from '../../../pages/main/Title';
import { MESSAGE } from '../../../constants/Text';

// 블로그 버튼이 라우터 링크(Link)라 라우터 안에서 그린다.
const renderTitle = () => render(<MemoryRouter><Title /></MemoryRouter>);

describe('Title 컴포넌트 테스트', () => {

  beforeEach(() => {
    // jsdom은 canvas를 그리지 못한다. 점 격자는 장식이라 그리기를 건너뛰게 둔다.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  it('제목(h1)과 부제목(모바일, 데스크톱 문구)을 렌더링해야 한다.', () => {
    // Given, When
    renderTitle();

    // Then
    // 모바일 문구는 줄바꿈만 다르다. 공백을 합치지 않고 비교해야 두 문구가 구분된다.
    const exact = { collapseWhitespace: false };
    expect(screen.getByRole('heading', { level: 1, name: MESSAGE.TITLE })).toBeInTheDocument();
    expect(screen.getByLabelText(MESSAGE.TITLE_SUB_MOBILE, exact)).toBeInTheDocument();
    expect(screen.getByLabelText(MESSAGE.TITLE_SUB_DESKTOP, exact)).toBeInTheDocument();
  });

  it('부제목의 강조 낱말은 두 문구에 모두 들어 있어야 한다.', () => {
    // Given
    const subtitles = [MESSAGE.TITLE_SUB_MOBILE, MESSAGE.TITLE_SUB_DESKTOP];

    // When, Then
    for (const word of MESSAGE.TITLE_HIGHLIGHTS) {
      for (const subtitle of subtitles) {
        expect(subtitle).toContain(word);
      }
    }
  });

  it('부제목 글자는 왼쪽부터 차례로 밝아지도록 뒤로 갈수록 늦게 시작해야 한다.', () => {
    // Given, When
    renderTitle();

    // Then
    const subtitle = screen.getByLabelText(MESSAGE.TITLE_SUB_DESKTOP, { collapseWhitespace: false });
    const delays = [...subtitle.querySelectorAll<HTMLElement>('span > span')].map((letter) => parseFloat(letter.style.animationDelay));
    expect(delays.length).toBeGreaterThan(1);
    expect(delays).toEqual([...delays].sort((a, b) => a - b));
    expect(new Set(delays).size).toBe(delays.length);
    // 강조 낱말은 반짝이지 않고 강조색을 유지한다
    const highlightedLetters = subtitle.querySelectorAll('.text-accent');
    expect(highlightedLetters.length).toBeGreaterThan(0);
    highlightedLetters.forEach((letter) => expect(letter.querySelector('span')).toBeNull());
  });

  it('블로그 버튼은 전체 글 목록(/blog)으로 가는 링크여야 한다.', () => {
    // Given, When
    renderTitle();

    // Then
    expect(screen.getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '/blog');
  });

  it('띠의 특징은 읽는 내용으로 한 번만 두고, 흐르는 되풀이는 보조 기술에서 숨겨야 한다.', () => {
    // Given, When
    const { container } = renderTitle();

    // Then
    expect(screen.getByText(MESSAGE.TITLE_TRAITS.join(', '))).toBeInTheDocument();
    const movingTrack = container.querySelector('ul')?.parentElement;
    expect(movingTrack).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
  });
});
