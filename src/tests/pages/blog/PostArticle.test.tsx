import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Outlet, createRoutesStub } from 'react-router'
import PostArticle from '../../../pages/blog/PostArticle'
import { getThumbnailUrl, type Post } from '../../../constants/Posts'

const post = (overrides: Partial<Post> = {}): Post => ({
  slug: 'turn-server',
  title: 'TURN 서버 제목',
  date: '2026-11-20',
  category: 'retrospect',
  summary: '요약',
  pinned: false,
  thumbnail: null,
  html: '<p>본문</p>',
  markdown: '본문',
  ...overrides,
})

// 화면의 헤더가 루트 loader 값을 읽으므로 루트 라우트(id: root)가 있는 데이터 라우터 안에서 그린다.
function renderArticle(value: Post) {
  const Stub = createRoutesStub([
    {
      id: 'root',
      path: '/',
      Component: Outlet,
      loader: () => ({ navCategoryIds: [], pinned: [], recent: [] }),
      children: [{ path: 'posts/:slug', Component: () => <PostArticle post={value} /> }],
    },
  ])
  return render(<Stub initialEntries={[`/posts/${value.slug}`]} />)
}

describe('글 상세 화면', () => {
  it('썸네일이 있는 글은 제목 줄에 그림을 그리고, 그림은 제목의 이름에 섞이지 않는다', async () => {
    renderArticle(post({ thumbnail: 'abc-123.webp' }))

    const heading = await screen.findByRole('heading', { level: 1, name: 'TURN 서버 제목' })
    const image = heading.parentElement?.querySelector('img')
    expect(image).toHaveAttribute('src', getThumbnailUrl('abc-123.webp'))
    expect(image).toHaveAttribute('alt', '')
    // 처음부터 보이는 자리라 늦게 받지 않는다
    expect(image).not.toHaveAttribute('loading')
  })

  it('썸네일이 없는 글은 그림 없이 제목과 본문만 그린다', async () => {
    const { container } = renderArticle(post())

    expect(await screen.findByRole('heading', { level: 1, name: 'TURN 서버 제목' })).toBeInTheDocument()
    expect(screen.getByText('본문')).toBeInTheDocument()
    expect(container.querySelector('article img')).toBeNull()
  })
})
