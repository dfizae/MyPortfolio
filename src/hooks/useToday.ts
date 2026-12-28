import { useSyncExternalStore } from 'react'
import { getToday } from '../utils/relativeDate'

const subscribe = () => () => {}
const getServerToday = () => null

// 브라우저에서는 한국 시간의 오늘(YYYY-MM-DD)을, 서버와 첫 그리기에서는 null을 돌려준다.
// 홈은 빌드 때 만든 HTML로, 글 목록은 CDN에 저장된 HTML로 나가서 서버가 아는 오늘은 방문자의 오늘과 다를 수 있다.
export default function useToday(): string | null {
  return useSyncExternalStore(subscribe, getToday, getServerToday)
}
