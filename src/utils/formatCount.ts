const COUNT_FORMAT = new Intl.NumberFormat('ko-KR')

// 조회수와 좋아요 수를 세 자리마다 쉼표로 끊는다: 1234 → "1,234" (DESIGN.md §6 숫자 표기).
export function formatCount(count: number): string {
  return COUNT_FORMAT.format(count)
}
