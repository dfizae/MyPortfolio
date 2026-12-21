import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import { ArrowRight, PanelRight } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet'
import type { BlogMenu } from '../../hooks/useBlogMenu'
import { MESSAGE } from '../../constants/Text'

const ITEM_CLASS = 'block rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-night-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-[current=page]:bg-night-ink/10'

type MenuPanelProps = { menus: readonly string[]; anchorPrefix: string; blog: BlogMenu }

// 작은 제목과 링크 목록 한 묶음.
function Group({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section className={className}>
      <h3 className="px-3 pb-1 text-sm text-night-muted">{title}</h3>
      <ul>{children}</ul>
    </section>
  )
}

// 헤더 오른쪽 버튼으로 여닫는 창 (DESIGN.md §7 여닫는 창): 대표 글, 최근 글, 글 분류, 맨 아래 블로그 가기.
// 섹션 비즈가 없는 화면(글 페이지, lg 미만)에서는 홈 섹션 메뉴도 맨 위에 보인다.
export default function MenuPanel({ menus, anchorPrefix, blog }: MenuPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)
  const isHome = anchorPrefix === ''
  const postGroups = [
    { title: MESSAGE.POSTS_PINNED_TITLE, posts: blog.pinned },
    { title: MESSAGE.POSTS_RECENT_TITLE, posts: blog.recent },
  ].filter(({ posts }) => posts.length > 0)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        aria-label={MESSAGE.MENU_OPEN}
        className="flex size-10 cursor-pointer items-center justify-center rounded text-night-ink transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <PanelRight aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent closeLabel={MESSAGE.MENU_CLOSE}>
        <SheetTitle className="sr-only">{MESSAGE.NAV_LABEL}</SheetTitle>
        <nav aria-label={MESSAGE.NAV_LABEL} className="flex flex-1 flex-col gap-6">
          <Group title={MESSAGE.NAV_SECTIONS} className={isHome ? 'lg:hidden' : undefined}>
            {menus.map((menu) => (
              <li key={menu}>
                <Link to={`${anchorPrefix}#${menu.toLowerCase()}`} onClick={close} className={ITEM_CLASS}>
                  {menu}
                </Link>
              </li>
            ))}
          </Group>

          {postGroups.map(({ title, posts }) => (
            <Group key={title} title={title}>
              {posts.map(({ slug, title: postTitle }) => (
                <li key={slug}>
                  <NavLink to={`/posts/${slug}`} onClick={close} className={`${ITEM_CLASS} truncate`}>
                    {postTitle}
                  </NavLink>
                </li>
              ))}
            </Group>
          ))}
          {/* 글 목록을 받지 못했으면 글이 없다고 말하지 않고 자리를 비운다 */}
          {blog.postsLoaded && postGroups.length === 0 && <p className="px-3 text-night-muted">{MESSAGE.POSTS_EMPTY}</p>}

          {blog.categories.length > 0 && (
            <Group title={MESSAGE.NAV_CATEGORIES}>
              {blog.categories.map(({ path, label }) => (
                <li key={path}>
                  <NavLink to={path} onClick={close} className={ITEM_CLASS}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </Group>
          )}

          <Link
            to="/blog"
            onClick={close}
            className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-bold text-brand-ink transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {MESSAGE.TITLE_CTA}
            <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
