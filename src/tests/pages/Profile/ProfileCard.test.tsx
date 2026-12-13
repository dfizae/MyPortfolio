import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileCard from '../../../pages/main/Profile/ProfileCard';
import { MESSAGE } from '../../../constants/Text';
import { EXPERIENCES } from '../../../constants/Experience';

describe('ProfileCard 컴포넌트 테스트', () => {

  it('기본 정보, 소개 글, 핵심 역량, 교육·협업 경험을 한 묶음에 보여야 한다.', () => {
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
    expect(screen.getByRole('heading', { name: MESSAGE.MY_EXPERIENCE_TITLE })).toBeInTheDocument();
    EXPERIENCES.forEach((experience) => {
      expect(screen.getByText(experience.name)).toBeInTheDocument();
    });
  });
});
