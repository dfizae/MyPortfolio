import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import Title from '../../../pages/main/Title';
import { MESSAGE } from '../../../constants/Text';

describe('Title 컴포넌트 테스트', () => {

  beforeEach(() => {
    // jsdom은 canvas를 그리지 못한다. 점 격자는 장식이라 그리기를 건너뛰게 둔다.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  it('제목(h1)과 부제목(모바일, 데스크톱 문구)을 렌더링해야 한다.', () => {
    // Given, When
    render(<Title />);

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

  it('프로젝트 버튼은 Projects 섹션으로 가는 링크여야 한다.', () => {
    // Given, When
    render(<Title />);

    // Then
    expect(screen.getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '#project');
  });

  it('띠의 특징은 읽는 내용으로 한 번만 두고, 흐르는 되풀이는 보조 기술에서 숨겨야 한다.', () => {
    // Given, When
    const { container } = render(<Title />);

    // Then
    expect(screen.getByText(MESSAGE.TITLE_TRAITS.join(', '))).toBeInTheDocument();
    const movingTrack = container.querySelector('ul')?.parentElement;
    expect(movingTrack).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
  });
});
