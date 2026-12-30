// 글의 조회수와 좋아요 수를 브라우저에서 읽고 올린다. 글 상세의 응답은 CDN에 저장돼 서버에서는 셀 수 없다.
// DB의 함수(supabase/migrations의 post_stats)를 fetch로 바로 부른다. 방문자가 supabase-js를 받지 않게 하려는 것이다.
import { LINK } from '../constants/HyperLink'
import { SUPABASE } from '../constants/Supabase'

export type PostStats = { views: number; likes: number }

const VIEWED_KEY = 'post-viewed:'
const LIKED_KEY = 'post-liked:'

// 저장소를 막아 둔 브라우저(쿠키 차단 등)에서는 읽고 쓸 때 예외가 난다. 그때는 저장하지 않은 것으로 본다.
function readStorage(storage: 'sessionStorage' | 'localStorage', key: string) {
  try {
    return window[storage].getItem(key)
  } catch {
    return null
  }
}

function writeStorage(storage: 'sessionStorage' | 'localStorage', key: string, value: string | null) {
  try {
    if (value === null) window[storage].removeItem(key)
    else window[storage].setItem(key, value)
  } catch {
    // 저장하지 못해도 숫자는 보여 준다. 다음에 열면 다시 세거나 누르지 않은 것으로 보인다.
  }
}

async function callStats(name: 'get_post_stats' | 'record_post_view' | 'like_post', args: Record<string, unknown>): Promise<PostStats> {
  const response = await fetch(`${SUPABASE.URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: SUPABASE.PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  if (!response.ok) throw new Error(`${name} 응답 ${response.status}`)
  // 표를 돌려주는 함수라 줄의 배열이 온다. 없는 글이면 빈 배열이다.
  const [row] = (await response.json()) as Partial<PostStats>[]
  if (typeof row?.views !== 'number' || typeof row.likes !== 'number') throw new Error(`${name}가 숫자를 돌려주지 않았다`)
  return { views: row.views, likes: row.likes }
}

// 운영 주소에서만 조회수를 올린다. 로컬 미리보기, 테스트, 성능 측정, 미리보기 배포는 읽기만 한다.
function isCountingHost() {
  return window.location.hostname === new URL(LINK.LINK_SITE).hostname
}

// 글을 열었을 때 부른다. 같은 탭에서 이미 센 글은 다시 올리지 않고 읽기만 한다.
export async function openPostStats(slug: string): Promise<PostStats> {
  if (!isCountingHost() || readStorage('sessionStorage', VIEWED_KEY + slug)) return callStats('get_post_stats', { post_slug: slug })
  const stats = await callStats('record_post_view', { post_slug: slug })
  writeStorage('sessionStorage', VIEWED_KEY + slug, '1')
  return stats
}

// 이 브라우저에서 좋아요를 눌러 둔 글인지. 누가 눌렀는지는 DB에 없고 여기에만 남는다.
export function hasLikedPost(slug: string) {
  return readStorage('localStorage', LIKED_KEY + slug) === '1'
}

export async function likePost(slug: string, liked: boolean): Promise<PostStats> {
  const stats = await callStats('like_post', { post_slug: slug, liked })
  writeStorage('localStorage', LIKED_KEY + slug, liked ? '1' : null)
  return stats
}
