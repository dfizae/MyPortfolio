import { render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Outlet, createRoutesStub } from 'react-router'
import CategoryPage from '../../../pages/blog/CategoryPage'
import { getThumbnailUrl, type PostSummary } from '../../../constants/Posts'
import { MESSAGE } from '../../../constants/Text'
import { MAIN_ID } from '../../../constants/Anchor'

const post = (slug: string, overrides: Partial<PostSummary> = {}): PostSummary => ({
  slug,
  title: `${slug} 제목`,
  date: '2026-11-20',
  category: 'retrospect',
  summary: `${slug} 요약`,
  pinned: false,
  thumbnail: null,
  ...overrides,
})

// 화면의 헤더와 분류 탭이 루트 loader 값을 읽으므로 루트 라우트(id: root)가 있는 데이터 라우터 안에서 그린다.
function renderPage(posts: PostSummary[], { path = '/blog', navCategoryIds = [] as string[] } = {}) {
  const Page = () => <CategoryPage posts={posts} />
  const Stub = createRoutesStub([
    {
      id: 'root',
      path: '/',
      Component: Outlet,
      loader: () => ({ navCategoryIds, pinned: [], recent: [] }),
      children: [
        { path: 'blog', Component: Page },
        { path: 'study', Component: Page },
      ],
    },
  ])
  return render(<Stub initialEntries={[path]} />)
}

describe('글 목록 화면 (전체 목록 /blog)', () => {
  it('글이 없으면 머리말(라벨, 제목, 설명)과 안내 문구를 보여 준다', async () => {
    // Given, When
    renderPage([])

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.BLOG_HEADING })).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.BLOG_LABEL)).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.BLOG_DESCRIPTION)).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.POSTS_EMPTY)).toBeInTheDocument()
  })

  it('본문(main)은 건너뛰는 링크가 가리키는 id를 갖고 포커스를 받을 수 있다', async () => {
    // Given, When
    renderPage([])

    // Then
    const main = await screen.findByRole('main')
    expect(main).toHaveAttribute('id', MAIN_ID)
    expect(main).toHaveAttribute('tabindex', '-1')
  })

  it('분류가 다른 글도 받은 순서대로 보여 주고 항목은 글 주소로 이어진다', async () => {
    // Given, When
    renderPage([post('turn-server'), post('ai-screens', { category: 'study' })])

    // Then
    const first = await screen.findByRole('link', { name: /turn-server 제목/ })
    const second = screen.getByRole('link', { name: /ai-screens 제목/ })
    expect(first).toHaveAttribute('href', '/posts/turn-server')
    expect(second).toHaveAttribute('href', '/posts/ai-screens')
    expect(second).toHaveTextContent(MESSAGE.POST_CATEGORY_STUDY)
    expect(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.queryByText(MESSAGE.POSTS_EMPTY)).toBeNull()
  })

  it('공개한 글이 없으면 분류 탭을 그리지 않는다', async () => {
    // Given, When
    renderPage([])

    // Then
    await screen.findByRole('heading', { level: 1, name: MESSAGE.BLOG_HEADING })
    expect(screen.queryByRole('navigation', { name: MESSAGE.NAV_CATEGORIES })).toBeNull()
  })

  it('분류 탭에는 전체와 글이 있는 분류만 보이고 전체 탭이 지금 위치로 표시된다', async () => {
    // Given, When
    renderPage([post('ai-screens', { category: 'study' })], { navCategoryIds: ['study'] })

    // Then
    const tabs = within(await screen.findByRole('navigation', { name: MESSAGE.NAV_CATEGORIES }))
    expect(tabs.getByRole('link', { name: MESSAGE.BLOG_TAB_ALL })).toHaveAttribute('aria-current', 'page')
    expect(tabs.getByRole('link', { name: MESSAGE.POST_CATEGORY_STUDY })).toHaveAttribute('href', '/study')
    expect(tabs.getByRole('link', { name: MESSAGE.POST_CATEGORY_STUDY })).not.toHaveAttribute('aria-current')
    expect(tabs.queryByRole('link', { name: MESSAGE.POST_CATEGORY_RETROSPECT })).toBeNull()
    expect(tabs.queryByRole('link', { name: MESSAGE.POST_CATEGORY_ALGORITHM })).toBeNull()
  })

  it('분류 목록(/study)에서도 머리말의 제목은 같고 그 분류의 탭이 지금 위치로 표시된다', async () => {
    // Given, When
    renderPage([post('ai-screens', { category: 'study' })], { path: '/study', navCategoryIds: ['study'] })

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.BLOG_HEADING })).toBeInTheDocument()
    const tabs = within(screen.getByRole('navigation', { name: MESSAGE.NAV_CATEGORIES }))
    expect(tabs.getByRole('link', { name: MESSAGE.POST_CATEGORY_STUDY })).toHaveAttribute('aria-current', 'page')
    expect(tabs.getByRole('link', { name: MESSAGE.BLOG_TAB_ALL })).not.toHaveAttribute('aria-current')
  })

  describe('글 목록 행', () => {
    afterEach(() => vi.useRealTimers())

    it('썸네일이 있는 글에만 그림을 그리고, 그림은 링크의 이름에 섞이지 않는다', async () => {
      // Given, When
      renderPage([post('turn-server', { thumbnail: 'abc-123.webp' }), post('ai-screens')])

      // Then
      const withThumbnail = await screen.findByRole('link', { name: /turn-server 제목/ })
      const image = withThumbnail.querySelector('img')
      expect(image).toHaveAttribute('src', getThumbnailUrl('abc-123.webp'))
      expect(image).toHaveAttribute('alt', '')
      expect(screen.getByRole('link', { name: /ai-screens 제목/ }).querySelector('img')).toBeNull()
    })

    it('쓴 지 일주일이 안 된 글은 며칠 전인지로, 그 뒤의 글은 날짜 그대로 보여 준다', async () => {
      // Given: 한국 시간 2026-12-28
      vi.useFakeTimers({ toFake: ['Date'] })
      vi.setSystemTime(new Date('2026-12-28T03:00:00Z'))

      // When
      renderPage([post('today', { date: '2026-12-28' }), post('recent', { date: '2026-12-25' }), post('old', { date: '2026-12-21' })])

      // Then
      const dateOf = (name: RegExp) => within(screen.getByRole('link', { name })).getByRole('time')
      expect(within(await screen.findByRole('link', { name: /today 제목/ })).getByRole('time')).toHaveTextContent(MESSAGE.POST_DATE_TODAY)
      expect(dateOf(/recent 제목/)).toHaveTextContent(`3${MESSAGE.POST_DATE_DAYS_AGO}`)
      expect(dateOf(/recent 제목/)).toHaveAttribute('datetime', '2026-12-25')
      expect(dateOf(/old 제목/)).toHaveTextContent('2026-12-21')
    })
  })
})
