import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Projects from '../../../pages/main/Projects';
import { MESSAGE } from '../../../constants/Text';

// 1. Lottie를 테스트에 제외하기 위해 mocking
vi.mock('lottie-react', () => ({
  default: () => <div data-testid="lottie-mock" />
}));

describe('Projects 페이지 통합 테스트', () => {

  it('제목, Lottie 아이콘, 그리고 실제 프로젝트 카드 목록을 렌더링해야 한다', async () => {

    // Given, When
    render(<Projects />);

    // Then

    // 1. 가짜 Lottie가 렌더링 되었는가? (지연 로딩되므로 findBy로 대기)
    expect(await screen.findByTestId('lottie-mock')).toBeInTheDocument();

    // 2. AnimatedLetters'의 aria-label을 찾는다.
    expect(screen.getByLabelText('Projects')).toBeInTheDocument();

    // 3. 앱·웹 프로젝트(KeyFin, 냉큼, 방방봐)가 책(lg 이상)과 세로 카드 목록(lg 미만) 양쪽에 나오는지 확인
    // 화면 너비에 따라 한쪽만 보이게 하는 것은 CSS라서, 테스트에서는 둘 다 잡힌다.
    expect(screen.getAllByText('KeyFin')).toHaveLength(2);
    expect(screen.getAllByText('냉큼')).toHaveLength(2);
    expect(screen.getAllByText('방방봐')).toHaveLength(2);

    // 4. 퍼블리싱 묶음 제목과 GLYF, MyProtein이 양쪽에 잘나오는지 확인
    expect(screen.getAllByText(MESSAGE.PROJECT_PUBLISHING_TITLE)).toHaveLength(2);
    expect(screen.getAllByText('GLYF')).toHaveLength(2);
    expect(screen.getAllByText('MyProtein')).toHaveLength(2);
  });

});