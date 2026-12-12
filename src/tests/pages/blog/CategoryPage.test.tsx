import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { createRoutesStub } from 'react-router'
import CategoryPage from '../../../pages/blog/CategoryPage'
import type { PostSummary } from '../../../constants/Posts'
import { MESSAGE } from '../../../constants/Text'

const post = (slug: string, overrides: Partial<PostSummary> = {}): PostSummary => ({
  slug,
  title: `${slug} 제목`,
  date: '2026-11-20',
  category: 'retrospect',
  summary: `${slug} 요약`,
  pinned: false,
  ...overrides,
})

// 화면의 헤더가 루트 loader 값을 읽으므로 데이터 라우터 안에서 그린다.
function renderPage(posts: PostSummary[]) {
  const Stub = createRoutesStub([{ path: '/blog', Component: () => <CategoryPage label={MESSAGE.BLOG_TITLE} posts={posts} /> }])
  return render(<Stub initialEntries={['/blog']} />)
}

describe('글 목록 화면 (전체 목록 /blog)', () => {
  it('글이 없으면 제목과 안내 문구를 보여 준다', async () => {
    // Given, When
    renderPage([])

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.BLOG_TITLE })).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.POSTS_EMPTY)).toBeInTheDocument()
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
})
