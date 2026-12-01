import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileCard from '../../../pages/main/Profile/ProfileCard';
import { MESSAGE } from '../../../constants/Text';
import { EXPERIENCES } from '../../../constants/Experience';
import { category, skillData } from '../../../constants/Skills';

describe('ProfileCard 컴포넌트 테스트', () => {

  it('기본 정보, 개발자로서의 방향, 교육·협업 경험을 한 카드에 보여야 한다.', () => {
    // Given, When
    render(<ProfileCard />);

    // Then
    expect(screen.getByText(MESSAGE.NAME)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: MESSAGE.MY_DIRECTION_TITLE })).toBeInTheDocument();
    expect(screen.getByText(/웹에서는 되던 기능이 React Native 앱에서는/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: MESSAGE.MY_EXPERIENCE_TITLE })).toBeInTheDocument();
    EXPERIENCES.forEach((experience) => {
      expect(screen.getByText(experience.name)).toBeInTheDocument();
    });
  });

  it('기술 스택은 탭 없이 모든 분류와 그 분류의 기술을 한꺼번에 보여야 한다.', () => {
    // Given, When
    render(<ProfileCard />);

    // Then: 분류 이름 바로 옆 줄에 그 분류의 기술이 모두 있다
    expect(screen.getByRole('heading', { name: MESSAGE.SKILLS_TITLE })).toBeInTheDocument();
    category.forEach((name) => {
      const row = screen.getByText(name, { selector: 'dt' }).closest('div');
      expect(row).not.toBeNull();
      if (!row) return;
      skillData[name].forEach((skill) => {
        expect(within(row).getByText(skill.name)).toBeInTheDocument();
      });
    });
  });
});
