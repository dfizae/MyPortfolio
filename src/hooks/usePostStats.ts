import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { MESSAGE } from '../constants/Text'
import { hasLikedPost, likePost, openPostStats, type PostStats } from '../utils/postStats.client'

// 이어서 눌러도 알림이 쌓이지 않고 하나만 바뀌게 하는 이름.
const TOAST_ID = 'post-like'

type Loaded = { slug: string; stats: PostStats | null; liked: boolean }

// 글 상세의 조회수와 좋아요. 숫자는 방문자마다 달라 CDN에 저장되는 서버 응답에 넣지 못하고, 화면이 뜬 뒤 브라우저에서 받는다.
// stats가 undefined면 받는 중, null이면 읽지 못한 것이다(숫자와 버튼을 그리지 않는다).
export default function usePostStats(slug: string) {
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [isSending, setIsSending] = useState(false)

  // 글을 연 것을 DB의 조회수에 알리고 그때의 숫자를 받는다. 화면이 보인 뒤에 한 번 일어나는 일이라 effect에 둔다.
  useEffect(() => {
    let ignore = false
    openPostStats(slug)
      .then((stats) => {
        if (!ignore) setLoaded({ slug, stats, liked: hasLikedPost(slug) })
      })
      .catch((error: unknown) => {
        console.error('조회수와 좋아요 수를 읽지 못했다', error)
        if (!ignore) setLoaded({ slug, stats: null, liked: false })
      })
    return () => {
      ignore = true
    }
  }, [slug])

  // 다른 글로 옮긴 직후에는 앞 글의 값이 남아 있다. 지금 글의 값만 쓴다.
  const current = loaded?.slug === slug ? loaded : null

  const toggleLike = async () => {
    if (!current?.stats || isSending) return
    const liked = !current.liked
    setIsSending(true)
    try {
      const stats = await likePost(slug, liked)
      setLoaded({ slug, stats, liked })
    } catch (error) {
      console.error('좋아요를 반영하지 못했다', error)
      toast.error(MESSAGE.POST_LIKE_FAILED, { id: TOAST_ID })
    } finally {
      setIsSending(false)
    }
  }

  return { stats: current ? current.stats : undefined, liked: current?.liked ?? false, isSending, toggleLike }
}
