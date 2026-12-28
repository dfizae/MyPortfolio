import { MESSAGE } from '../constants/Text'

const DAY_MS = 24 * 60 * 60 * 1000
// 이 날수부터는 "며칠 전" 대신 날짜를 그대로 보인다 (DESIGN.md §7 글 목록 행).
const RELATIVE_DAYS = 7

// 한국 시간의 오늘(YYYY-MM-DD). 글의 날짜가 한국 날짜라 같은 기준으로 센다. sv-SE는 YYYY-MM-DD로 쓴다.
export function getToday(now = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(now)
}

// 글의 날짜를 오늘 기준으로 "오늘", "3일 전"처럼 바꾼다. 일주일이 지났거나 앞날이면 날짜 그대로 돌려준다.
export function formatPostDate(date: string, today: string): string {
  const days = Math.round((Date.parse(today) - Date.parse(date)) / DAY_MS)
  if (days === 0) return MESSAGE.POST_DATE_TODAY
  if (days > 0 && days < RELATIVE_DAYS) return `${days}${MESSAGE.POST_DATE_DAYS_AGO}`
  return date
}
