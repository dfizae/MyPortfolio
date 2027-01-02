import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Pencil } from 'lucide-react'
import { SUPABASE } from '../../constants/Supabase'
import { MESSAGE } from '../../constants/Text'

// 이 브라우저에 로그인 기록이 있는지. 저장소를 막아 둔 브라우저에서는 읽을 때 예외가 나고, 그때는 없는 것으로 본다.
function hasStoredLogin() {
  try {
    return window.localStorage.getItem(SUPABASE.AUTH_STORAGE_KEY) !== null
  } catch {
    return false
  }
}

// 사이트 주인이면 이 글의 id를, 아니면 null을 돌려준다. 로그인용 코드(supabase-js)는 여기서만 받는다.
async function findOwnPostId(slug: string) {
  const { supabase } = await import('../../utils/supabase.client')
  const { data: isOwner, error: ownerError } = await supabase.rpc('is_owner')
  if (ownerError) throw ownerError
  if (!isOwner) return null
  const { data, error } = await supabase.from('posts').select('id').eq('slug', slug).maybeSingle()
  if (error) throw error
  return data?.id ?? null
}

// 글 상세에서 그 글의 글쓰기 화면으로 가는 링크 (DESIGN.md §7 마크다운 복사 버튼). 사이트 주인에게만 보인다.
// 로그인 상태는 브라우저에만 있어 서버 응답에는 넣지 못한다. 화면이 뜬 뒤, 로그인 기록이 있는 브라우저에서만 주인인지 묻는다.
// 여기서는 링크를 보일지만 고른다. 주인이 아닌 사람의 수정은 /write의 입구와 DB의 권한 규칙이 막는다.
export default function OwnerEditLink({ slug }: { slug: string }) {
  const [own, setOwn] = useState<{ slug: string; id: string } | null>(null)

  useEffect(() => {
    if (!hasStoredLogin()) return
    let ignore = false
    findOwnPostId(slug)
      .then((id) => {
        if (id && !ignore) setOwn({ slug, id })
      })
      .catch((error: unknown) => console.error('주인인지 확인하지 못했다', error))
    return () => {
      ignore = true
    }
  }, [slug])

  // 다른 글로 옮긴 직후에는 앞 글의 id가 남아 있다.
  if (own?.slug !== slug) return null
  return (
    <Link
      to={`/write/${own.id}`}
      className="flex items-center gap-1.5 rounded py-1 transition-colors duration-200 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <Pencil aria-hidden="true" className="size-5" />
      {MESSAGE.POST_EDIT}
    </Link>
  )
}
