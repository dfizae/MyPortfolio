import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Skills from '../../../pages/main/Skills';
import { MESSAGE } from '../../../constants/Text';
import { SKILLS, SKILL_GROUPS } from '../../../constants/Skills';

// 분류 이름이 붙은 목록에 보이는 기술 이름
const shownSkills = (label: string) =>
  within(screen.getByRole('list', { name: label })).getAllByRole('listitem').map((chip) => chip.textContent);

describe('Skills 섹션 테스트', () => {

  it('제목과 분류 이름을 Frontend, Backend, Tool 순서로 보여야 한다.', () => {
    render(<Skills />);
    // 제목은 AnimatedLetters의 aria-label로 찾는다.
    expect(screen.getByLabelText(MESSAGE.SKILLS_SECTION_TITLE)).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(['Frontend', 'Backend', 'Tool']);
  });

  it('모든 기술이 자기 분류의 줄에 한 번씩, 정해진 순서로 보여야 한다.', () => {
    render(<Skills />);
    SKILL_GROUPS.forEach(({ id, label }) => {
      expect(shownSkills(label)).toEqual(SKILLS.filter((skill) => skill.group === id).map((skill) => skill.name));
    });
    expect(screen.getAllByRole('listitem')).toHaveLength(SKILLS.length);
  });

  it('Backend와 Tool 줄에는 해당 기술만 보여야 한다.', () => {
    render(<Skills />);
    expect(shownSkills('Backend')).toEqual(['Java', 'Spring Boot']);
    expect(shownSkills('Tool')).toEqual(['Vercel', 'Github', 'Figma', 'Photoshop']);
  });
});
