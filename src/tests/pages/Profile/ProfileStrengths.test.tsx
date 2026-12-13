import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileStrengths, { type Strength } from '../../../pages/main/Profile/ProfileStrengths';
import { MESSAGE } from '../../../constants/Text';

describe('ProfileStrengths 컴포넌트 단위 테스트', () => {

  const mockStrengths: Strength[] = [
    { title: '역량 A', evidence: '근거 A입니다.' },
    { title: '역량 B', evidence: '근거 B입니다.' },
  ];

  it('섹션 제목 아래에 props로 받은 역량마다 제목과 근거를 순서대로 보여야 한다.', () => {
    // Given, When
    render(<ProfileStrengths strengths={mockStrengths} />);

    // Then
    expect(screen.getByRole('heading', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    const items = within(screen.getByRole('list', { name: MESSAGE.MY_STRENGTHS_TITLE })).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(['역량 A근거 A입니다.', '역량 B근거 B입니다.']);
  });

  it('역량이 없으면 제목과 목록을 그리지 않아야 한다.', () => {
    // Given, When
    const { container } = render(<ProfileStrengths strengths={[]} />);

    // Then
    expect(container).toBeEmptyDOMElement();
  });
});
