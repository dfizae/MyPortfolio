import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileStrengths, { type Strength } from '../../../pages/main/Profile/ProfileStrengths';
import { MESSAGE } from '../../../constants/Text';

describe('ProfileStrengths 컴포넌트 단위 테스트', () => {

  const mockStrengths: Strength[] = [
    { title: '역량 A', description: '설명 A입니다.' },
    { title: '역량 B', description: '설명 B입니다.' },
  ];

  it('섹션 제목 아래에 props로 받은 역량마다 소제목과 설명을 순서대로 보여야 한다.', () => {
    // Given, When
    render(<ProfileStrengths strengths={mockStrengths} />);

    // Then
    expect(screen.getByRole('heading', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    const items = within(screen.getByRole('list', { name: MESSAGE.MY_STRENGTHS_TITLE })).getAllByRole('listitem');
    expect(items).toHaveLength(mockStrengths.length);
    items.forEach((item, i) => {
      // 번호와 꺾쇠는 장식이라 소제목의 이름에 들어가지 않는다.
      expect(within(item).getByRole('heading', { name: mockStrengths[i].title })).toBeInTheDocument();
      expect(within(item).getByText(mockStrengths[i].description)).toBeInTheDocument();
      expect(within(item).getByText(String(i + 1)).closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });

  it('역량이 없으면 제목과 목록을 그리지 않아야 한다.', () => {
    // Given, When
    const { container } = render(<ProfileStrengths strengths={[]} />);

    // Then
    expect(container).toBeEmptyDOMElement();
  });
});
