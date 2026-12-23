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
    expect(screen.getByText(MESSAGE.CERTIFICATE)).toBeInTheDocument();
    expect(screen.getByText(MESSAGE.EMAIL)).toBeInTheDocument();
    expect(screen.getByText(/학과 모바일 프로그래밍 수업의 팀 과제 발표에서 건물 소방 앱을 봤습니다/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: MESSAGE.MY_STRENGTHS_TITLE })).toBeInTheDocument();
    MESSAGE.MY_STRENGTHS.forEach((strength) => {
      expect(screen.getByText(strength.title)).toBeInTheDocument();
    });
  });

  it('소개 글의 강조 구절을 mark로 감싸고 문장은 그대로 읽혀야 한다.', () => {
    // Given, When
    const { container } = render(<ProfileCard />);

    // Then
    const marks = Array.from(container.querySelectorAll('mark'));
    const sentence = MESSAGE.MY_DIRECTION_COMMENT.split('\n').find((line) => line.includes(MESSAGE.MY_DIRECTION_HIGHLIGHTS[0]));
    expect(marks.map((mark) => mark.textContent)).toEqual([...MESSAGE.MY_DIRECTION_HIGHLIGHTS]);
    expect(marks[0].parentElement).toHaveTextContent(sentence ?? '');
  });
});
