import { describe, expect, it } from 'vitest'
import { MESSAGE } from '../../constants/Text'
import { formatPostDate, getToday } from '../../utils/relativeDate'

describe('getToday', () => {
  it('한국 시간의 날짜를 YYYY-MM-DD로 돌려준다. UTC로는 전날이어도 한국 날짜를 쓴다', () => {
    expect(getToday(new Date('2026-12-27T15:30:00Z'))).toBe('2026-12-28')
    expect(getToday(new Date('2026-12-28T14:59:00Z'))).toBe('2026-12-28')
  })
})

describe('formatPostDate', () => {
  const TODAY = '2026-12-28'

  it('오늘 쓴 글은 오늘이라고 한다', () => {
    expect(formatPostDate('2026-12-28', TODAY)).toBe(MESSAGE.POST_DATE_TODAY)
  })

  it.each([
    ['2026-12-27', 1],
    ['2026-12-22', 6],
  ])('%s에 쓴 글은 %d일 전이다', (date, days) => {
    expect(formatPostDate(date, TODAY)).toBe(`${days}${MESSAGE.POST_DATE_DAYS_AGO}`)
  })

  it('달이 바뀌어도 날수로 센다', () => {
    expect(formatPostDate('2026-11-29', '2026-12-02')).toBe(`3${MESSAGE.POST_DATE_DAYS_AGO}`)
  })

  it.each(['2026-12-21', '2026-11-20', '2026-12-30', '날짜 아님'])('일주일이 지났거나 앞날이거나 날짜가 아닌 %s는 그대로 돌려준다', (date) => {
    expect(formatPostDate(date, TODAY)).toBe(date)
  })
})
