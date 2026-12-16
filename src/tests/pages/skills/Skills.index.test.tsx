import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import Skills from '../../../pages/main/Skills';
import { MESSAGE } from '../../../constants/Text';
import { SKILLS, SKILL_FILTERS, SKILL_GROUP_LABELS, type Skill } from '../../../constants/Skills';

// 화면에 보이는 타일 목록. 높이를 잡는 목록은 aria-hidden이라 역할 조회에 잡히지 않는다.
const shownList = () => screen.getByRole('list', { name: MESSAGE.SKILLS_LIST_LABEL });
// 보이는 타일의 글자. 타일 하나는 번호, 기술 이름, 분류 순서로 이어진다.
const shownTileTexts = () => within(shownList()).getAllByRole('listitem').map((tile) => tile.textContent);
// 기술 목록을 타일로 그렸을 때 나와야 하는 글자. 번호는 보이는 순서대로 01부터 붙는다.
const tileTexts = (skills: Skill[]) =>
  skills.map((skill, index) => `${String(index + 1).padStart(2, '0')}${skill.name}${SKILL_GROUP_LABELS[skill.group]}`);

describe('Skills 섹션 테스트', () => {

  it('제목과 All, Frontend, Backend, Tool 필터를 보이고 처음에는 All이 눌려 모든 기술이 번호, 이름, 분류와 함께 보여야 한다.', () => {
    // Given, When
    render(<Skills />);

    // Then
    // 제목은 AnimatedLetters의 aria-label로 찾는다.
    expect(screen.getByLabelText(MESSAGE.SKILLS_SECTION_TITLE)).toBeInTheDocument();
    const tabs = within(screen.getByRole('group', { name: MESSAGE.SKILLS_FILTER_LABEL })).getAllByRole('button');
    expect(tabs.map((tab) => tab.textContent)).toEqual(SKILL_FILTERS.map((filter) => filter.label));
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
    expect(shownTileTexts()).toEqual(tileTexts(SKILLS));
  });

  it('Backend 필터를 누르면 backend 기술만 보이고 번호는 01부터 다시 붙어야 한다.', async () => {
    // Given
    const user = userEvent.setup();
    render(<Skills />);

    // When
    await user.click(screen.getByRole('button', { name: 'Backend' }));

    // Then
    expect(screen.getByRole('button', { name: 'Backend' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
    expect(shownTileTexts()).toEqual(['01JavaBackend', '02Spring BootBackend']);
  });

  it('Tool 필터를 누르면 도구만 보여야 한다.', async () => {
    // Given
    const user = userEvent.setup();
    render(<Skills />);

    // When
    await user.click(screen.getByRole('button', { name: 'Tool' }));

    // Then
    expect(shownTileTexts()).toEqual(['01VercelTool', '02GithubTool', '03FigmaTool', '04PhotoshopTool']);
  });

  it('Frontend 필터를 누르면 backend 기술을 숨기고, All을 누르면 다시 모두 보여야 한다.', async () => {
    // Given
    const user = userEvent.setup();
    render(<Skills />);

    // When
    await user.click(screen.getByRole('button', { name: 'Frontend' }));

    // Then
    expect(within(shownList()).getByText('React / React Native')).toBeInTheDocument();
    expect(within(shownList()).queryByText('Spring Boot')).not.toBeInTheDocument();

    // When
    await user.click(screen.getByRole('button', { name: 'All' }));

    // Then
    expect(shownTileTexts()).toEqual(tileTexts(SKILLS));
  });
});
