import { MESSAGE } from './Text';

// Profile 도입 애니메이션의 타이핑 장면들 (DESIGN.md §5 Profile 도입).
// 같은 id의 글자는 장면이 바뀌어도 같은 글자로 보고 자리만 옮긴다.
export type IntroLetter = { id: string; char: string };
export type IntroFrame = {
  letters: IntroLetter[];
  hold: number;       // 다음 장면까지 머무는 시간(ms)
  meaning?: 'origin' | 'handle'; // 아래에 보이는 닉네임의 뜻. origin은 Definition + zae, handle은 Dfizae로 줄어든 모습
  isMorph?: boolean;  // 치거나 지우는 대신 글자가 위아래로 바뀌는 장면
};

const toLetters = (text: string): IntroLetter[] => Array.from(text).map((char) => ({ id: char, char }));
// 한글은 조합 중에 글자가 바뀌므로 글자 대신 자리로 id를 준다.
const toSyllables = (text: string): IntroLetter[] => Array.from(text).map((char, i) => ({ id: `syllable-${i}`, char }));

const typeHangul = (text: string, hold: number): IntroFrame => ({ letters: toSyllables(text), hold });
const typeLatin = (text: string, hold: number): IntroFrame => ({ letters: toLetters(text), hold });

export const INTRO_FRAMES: IntroFrame[] = [
  typeHangul('', 400),
  // 재영을 한글 입력기처럼 조합하며 친다
  typeHangul('ㅈ', 110),
  typeHangul('재', 130),
  typeHangul('재ㅇ', 110),
  typeHangul('재여', 110),
  typeHangul('재영', 700),
  // 영, 재 순서로 지운다
  typeHangul('재', 180),
  typeHangul('', 250),
  typeLatin('j', 110),
  typeLatin('ja', 110),
  typeLatin('jae', 110),
  typeLatin('jae0', 500),
  // j는 z로, 0은 ro로 바뀐다
  { ...typeLatin('zaero', 850), isMorph: true },
  // ro를 지워 zae만 남긴다
  typeLatin('zaer', 140),
  typeLatin('zae', 350),
  // 커서는 오른쪽 끝에 둔 채 D, f, i가 앞에 차례로 떠오른다
  { ...typeLatin('Dzae', 160), isMorph: true },
  { ...typeLatin('Dfzae', 160), isMorph: true },
  // 닉네임이 완성되면 아래에 뜻이 나타나고, 닉네임에 쓰인 글자만 초록으로 남아 Dfizae로 모인다
  { ...typeLatin('Dfizae', 1600), isMorph: true, meaning: 'origin' },
  { ...typeLatin('Dfizae', 1500), meaning: 'handle' },
];

// Definition + zae에서 닉네임에 쓰인 글자를 앞에서부터 찾아 표시한다: [D]e[f][i]nition + [z][a][e]
export const ORIGIN_LETTERS = Array.from(MESSAGE.HANDLE_ORIGIN).reduce<{ char: string; isKept: boolean }[]>((letters, char) => {
  const keptCount = letters.filter(({ isKept }) => isKept).length;
  return [...letters, { char, isKept: char === MESSAGE.HANDLE[keptCount] }];
}, []);
