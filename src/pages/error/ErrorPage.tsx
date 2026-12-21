import { Link, useLocation } from 'react-router'
import { RotateCw } from 'lucide-react'
import { MESSAGE } from '../../constants/Text'
import BlogLayout from '../blog/BlogLayout'
import { PLAIN_BUTTON_CLASS, PRIMARY_BUTTON_CLASS } from '../write/styles'

// 없는 주소(404)와 그 밖의 오류에 보이는 화면 (DESIGN.md §7 없는 주소와 오류 화면).
// 헤더를 그대로 두어 막다른 화면이 되지 않게 하고, 기술적인 오류 내용은 보이지 않는다.
export default function ErrorPage({ notFound }: { notFound: boolean }) {
  const { pathname, search } = useLocation()
  return (
    <BlogLayout>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl md:text-4xl font-bold leading-snug break-keep text-balance text-ink">
          {notFound ? MESSAGE.ERROR_NOT_FOUND_TITLE : MESSAGE.ERROR_FAILED_TITLE}
        </h1>
        <p className="text-ink-muted">{notFound ? MESSAGE.ERROR_NOT_FOUND_GUIDE : MESSAGE.ERROR_FAILED_GUIDE}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {notFound ? (
          <>
            <Link to="/" className={PRIMARY_BUTTON_CLASS}>
              {MESSAGE.POSTS_BACK_HOME}
            </Link>
            <Link to="/blog" className={PLAIN_BUTTON_CLASS}>
              {MESSAGE.TITLE_CTA}
            </Link>
          </>
        ) : (
          <>
            {/* 같은 주소를 서버에서 다시 받는다. 링크라 스크립트가 실행되기 전에도 눌린다 */}
            <Link to={{ pathname, search }} reloadDocument className={`${PRIMARY_BUTTON_CLASS} flex items-center gap-2`}>
              <RotateCw aria-hidden="true" className="size-5" />
              {MESSAGE.ERROR_RETRY}
            </Link>
            {/* 글 목록도 같은 DB를 읽으므로 미리 만들어 둔 홈으로 보낸다 */}
            <Link to="/" reloadDocument className={PLAIN_BUTTON_CLASS}>
              {MESSAGE.POSTS_BACK_HOME}
            </Link>
          </>
        )}
      </div>
    </BlogLayout>
  )
}
