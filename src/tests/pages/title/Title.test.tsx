import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Title from '../../../pages/main/Title';
import { MESSAGE } from '../../../constants/Text';

describe('Title 컴포넌트 테스트', () => {

  it('제목과 부제목(모바일, 데스크톱 문구)을 렌더링해야 한다.', () => {
    // Given, When
    render(<Title />);

    // Then
    // 모바일 문구는 줄바꿈만 다르다. 공백을 합치지 않고 비교해야 두 문구가 구분된다.
    const exact = { collapseWhitespace: false };
    expect(screen.getByLabelText(MESSAGE.TITLE)).toBeInTheDocument();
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

  it('렌즈와 픽셀 제목은 장식이라 보조 기술에서 숨겨야 한다.', () => {
    // Given, When
    const { container } = render(<Title />);

    // Then
    const pixelTitle = container.querySelector('svg');
    const lensCode = container.querySelector('pre');
    expect(pixelTitle).toHaveAttribute('aria-hidden', 'true');
    expect(lensCode?.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
