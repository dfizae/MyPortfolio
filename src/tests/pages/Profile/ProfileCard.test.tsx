import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileCard from '../../../pages/main/Profile/ProfileCard';
import { MESSAGE } from '../../../constants/Text';

describe('ProfileCard 컴포넌트 테스트', () => {

  it('기본 정보, 소개 글, 핵심 역량을 한 묶음에 보여야 한다.', () => {
    // Given, When
    render(<ProfileCard />);

    // Then
    expect(screen.getByText(MESSAGE.NAME)).toBeInTheDocument();
    // 학력과 이메일은 이름표가 mark로 나뉘어 있어 줄(li)의 전체 글자로 찾는다
    const getLine = (text: string) => screen.getByText((_, element) => element?.tagName === 'LI' && element.textContent === text);
    expect(getLine(MESSAGE.CERTIFICATE)).toBeInTheDocument();
    expect(getLine(MESSAGE.EMAIL)).toBeInTheDocument();
    expect(screen.getByText(/학과 모바일 프로그래밍 수업의 팀 과제 발표에서 건물 소방 앱을 봤습니다/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    MESSAGE.MY_STRENGTHS.forEach((strength) => {
      expect(screen.getByText(strength.title)).toBeInTheDocument();
    });
  });

  it('소개의 강조 구절을 mark로 감싸고 줄은 그대로 읽혀야 한다.', () => {
    // Given, When
    const { container } = render(<ProfileCard />);

    // Then
    const marks = Array.from(container.querySelectorAll('mark'));
    expect(marks.map((mark) => mark.textContent)).toEqual([MESSAGE.HANDLE, MESSAGE.HANDLE_MEANING, ...MESSAGE.PROFILE_HIGHLIGHTS]);
    expect(marks[0]).toHaveClass('highlight-sweep-low');
    expect(marks[2].parentElement).toHaveTextContent(MESSAGE.CERTIFICATE);
    expect(marks.at(-1)?.parentElement).toHaveTextContent(MESSAGE.MY_DIRECTION_COMMENT.split('\n').at(-1) ?? '');
  });
});
