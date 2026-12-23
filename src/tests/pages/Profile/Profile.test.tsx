import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { INTRO_FRAMES, ORIGIN_LETTERS } from '../../../constants/ProfileIntro';
import { MESSAGE } from '../../../constants/Text';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

// 무대가 화면에 들어오고 나가는 것을 테스트가 직접 알린다.
let notify: ObserverCallback = () => {};
class ManualIntersectionObserver {
  constructor(callback: ObserverCallback) { notify = callback; }
  observe() {}
  unobserve() {}
  disconnect() {}
}

const BELOW_SCREEN = { isIntersecting: false, intersectionRatio: 0, boundingClientRect: { top: 900 } as DOMRect };
const ON_SCREEN = { isIntersecting: true, intersectionRatio: 0.9, boundingClientRect: { top: 64 } as DOMRect };
const PASSED = { isIntersecting: false, intersectionRatio: 0, boundingClientRect: { top: -1800 } as DOMRect };
const TYPING_MS = INTRO_FRAMES.reduce((sum, frame) => sum + frame.hold, 0);

const getStage = (container: HTMLElement) => container.querySelector('section > [aria-hidden="true"]') as HTMLElement;
const getHandle = () => screen.getByText((_, element) => element?.tagName === 'P' && element.textContent === MESSAGE.HANDLE);

describe('Profile 도입 애니메이션', () => {
  beforeEach(() => {
    vi.resetModules(); // 한 번만 재생하는 기록을 테스트마다 지운다
    vi.useFakeTimers();
    vi.stubGlobal('IntersectionObserver', ManualIntersectionObserver);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  async function renderProfile() {
    const { default: Profile } = await import('../../../pages/main/Profile');
    return render(<Profile />);
  }
  // 장면마다 타이머를 새로 걸므로 장면의 길이만큼씩 나눠 흘려보낸다.
  const playTyping = () => INTRO_FRAMES.forEach(({ hold }) => act(() => { vi.advanceTimersByTime(hold); }));

  it('타이핑의 마지막 글자는 사원증의 닉네임과 같아야 한다.', () => {
    expect(INTRO_FRAMES.at(-1)?.letters.map(({ char }) => char).join('')).toBe(MESSAGE.HANDLE);
  });

  it('Definition + zae에서 남는 글자를 이으면 닉네임이어야 한다.', () => {
    expect(ORIGIN_LETTERS.filter(({ isKept }) => isKept).map(({ char }) => char).join('')).toBe(MESSAGE.HANDLE);
  });

  it('화면에 들어오면 타이핑을 시작하고, 끝나면 닉네임을 사원증에 보여야 한다.', async () => {
    const { container } = await renderProfile();
    act(() => notify([BELOW_SCREEN]));
    expect(getHandle()).toHaveClass('opacity-0');

    act(() => notify([ON_SCREEN]));
    INTRO_FRAMES.slice(0, 5).forEach(({ hold }) => act(() => { vi.advanceTimersByTime(hold); }));
    expect(getStage(container)).toHaveTextContent('재영');

    INTRO_FRAMES.slice(5).forEach(({ hold }) => act(() => { vi.advanceTimersByTime(hold); }));
    act(() => { vi.advanceTimersByTime(3000); });
    expect(getStage(container)).toBeEmptyDOMElement();
    expect(getHandle()).not.toHaveClass('opacity-0');
  });

  it('재생 중에 건너뛰기 버튼을 누르면 끝 장면으로 건너뛰고, 남은 타이머가 되돌리지 않아야 한다.', async () => {
    const { container } = await renderProfile();
    act(() => notify([BELOW_SCREEN]));
    act(() => notify([ON_SCREEN]));
    fireEvent.click(screen.getByRole('button', { name: MESSAGE.INTRO_SKIP }));

    expect(getStage(container)).toBeEmptyDOMElement();
    expect(getHandle()).not.toHaveClass('opacity-0');
    act(() => { vi.advanceTimersByTime(TYPING_MS); });
    expect(getStage(container)).toBeEmptyDOMElement();
  });

  it('새로고침처럼 처음부터 화면에 보여도 재생해야 한다.', async () => {
    await renderProfile();
    act(() => notify([ON_SCREEN]));
    expect(screen.getByRole('button', { name: MESSAGE.INTRO_SKIP })).toBeInTheDocument();
    expect(getHandle()).toHaveClass('opacity-0');
  });

  it('닉네임이 완성되면 뜻을 아래에 보이고, 끝나면 소개에 남겨야 한다.', async () => {
    const { container } = await renderProfile();
    act(() => notify([ON_SCREEN]));
    INTRO_FRAMES.slice(0, -2).forEach(({ hold }) => act(() => { vi.advanceTimersByTime(hold); }));
    expect(getStage(container)).toHaveTextContent(`${MESSAGE.HANDLE_ORIGIN}${MESSAGE.HANDLE_MEANING}`);

    act(() => { vi.advanceTimersByTime(INTRO_FRAMES.at(-2)!.hold); });
    act(() => { vi.advanceTimersByTime(INTRO_FRAMES.at(-1)!.hold); });
    act(() => { vi.advanceTimersByTime(3000); });
    expect(getStage(container)).toBeEmptyDOMElement();
    expect(screen.getByText(MESSAGE.HANDLE_MEANING)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: MESSAGE.INTRO_SKIP })).not.toBeInTheDocument();
  });

  it('이미 지나친 자리에서 열리면 재생하지 않고 내용을 그대로 보여야 한다.', async () => {
    const { container } = await renderProfile();
    act(() => notify([PASSED]));
    playTyping();

    expect(getStage(container)).toBeEmptyDOMElement();
    expect(getHandle()).not.toHaveClass('opacity-0');
    expect(screen.getByText((_, element) => element?.tagName === 'LI' && element.textContent === MESSAGE.CERTIFICATE)).toBeInTheDocument();
  });
});
