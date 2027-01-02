import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Outlet, createRoutesStub } from 'react-router'
import PostArticle from '../../../pages/blog/PostArticle'
import { getThumbnailUrl, type Post } from '../../../constants/Posts'
import { SUPABASE } from '../../../constants/Supabase'
import { MESSAGE } from '../../../constants/Text'

// 조회수와 좋아요는 브라우저에서 DB의 함수를 부른다. 테스트는 DB에 닿지 않게 그 모듈을 바꿔 둔다.
const statsApi = vi.hoisted(() => ({ openPostStats: vi.fn(), hasLikedPost: vi.fn(), likePost: vi.fn() }))
vi.mock('../../../utils/postStats.client', () => statsApi)

// 수정 링크는 로그인 기록이 있을 때만 이 연결을 불러 주인인지 묻는다.
const ownerApi = vi.hoisted(() => ({ rpc: vi.fn(), maybeSingle: vi.fn() }))
vi.mock('../../../utils/supabase.client', () => ({
  supabase: {
    rpc: ownerApi.rpc,
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle: ownerApi.maybeSingle }) }) }),
  },
}))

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

const likeButton = () => screen.findByRole('button', { name: new RegExp(`^${MESSAGE.POST_LIKE}`) })

describe('글 상세 화면', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.clear()
    statsApi.openPostStats.mockResolvedValue({ views: 12, likes: 3 })
    statsApi.hasLikedPost.mockReturnValue(false)
  })

  it('썸네일이 있는 글은 머리말 띠의 바탕에 그림을 깔고, 그림은 제목의 이름에 섞이지 않는다', async () => {
    renderArticle(post({ thumbnail: 'abc-123.webp' }))

    const heading = await screen.findByRole('heading', { level: 1, name: 'TURN 서버 제목' })
    const image = heading.closest('header')?.querySelector('img')
    expect(image).toHaveAttribute('src', getThumbnailUrl('abc-123.webp'))
    expect(image).toHaveAttribute('alt', '')
    // 처음부터 보이는 자리라 늦게 받지 않는다
    expect(image).not.toHaveAttribute('loading')
  })

  it('썸네일이 없는 글은 그림 없이 제목과 본문만 그린다', async () => {
    const { container } = renderArticle(post())

    expect(await screen.findByRole('heading', { level: 1, name: 'TURN 서버 제목' })).toBeInTheDocument()
    expect(screen.getByText('본문')).toBeInTheDocument()
    expect(container.querySelector('main img')).toBeNull()
  })

  it('분류와 홈으로 가는 링크가 머리말과 본문 위에 있다', async () => {
    renderArticle(post())

    expect(await screen.findByRole('link', { name: MESSAGE.POST_CATEGORY_RETROSPECT })).toHaveAttribute('href', '/retrospect')
    expect(screen.getByRole('link', { name: MESSAGE.POSTS_BACK_HOME })).toHaveAttribute('href', '/')
  })

  it('조회수와 좋아요 수를 받아 보여 주고, 좋아요를 누르면 숫자와 누른 상태가 바뀐다', async () => {
    statsApi.likePost.mockResolvedValue({ views: 12, likes: 4 })
    renderArticle(post())

    const button = await likeButton()
    await waitFor(() => expect(button).toHaveTextContent(`${MESSAGE.POST_LIKE}3`))
    expect(screen.getByText(MESSAGE.POST_VIEWS).parentElement).toHaveTextContent('12')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(button)

    expect(statsApi.likePost).toHaveBeenCalledWith('turn-server', true)
    await waitFor(() => expect(button).toHaveTextContent(`${MESSAGE.POST_LIKE}4`))
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  it('천이 넘는 조회수와 좋아요 수는 세 자리마다 쉼표로 끊어 보인다', async () => {
    statsApi.openPostStats.mockResolvedValue({ views: 1234, likes: 5678 })
    renderArticle(post())

    await waitFor(() => expect(screen.getByText(MESSAGE.POST_VIEWS).parentElement).toHaveTextContent('1,234'))
    expect(await likeButton()).toHaveTextContent(`${MESSAGE.POST_LIKE}5,678`)
  })

  it('이 브라우저에서 이미 누른 글은 누른 상태로 보이고, 다시 누르면 좋아요를 거둔다', async () => {
    statsApi.hasLikedPost.mockReturnValue(true)
    statsApi.likePost.mockResolvedValue({ views: 12, likes: 2 })
    renderArticle(post())

    const button = await likeButton()
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))

    await userEvent.click(button)

    expect(statsApi.likePost).toHaveBeenCalledWith('turn-server', false)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
  })

  it('좋아요를 반영하지 못하면 숫자를 그대로 두고 다시 누를 수 있다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    statsApi.likePost.mockRejectedValue(new Error('실패'))
    renderArticle(post())

    const button = await likeButton()
    await waitFor(() => expect(button).toBeEnabled())
    await userEvent.click(button)

    expect(await screen.findByText(MESSAGE.POST_LIKE_FAILED)).toBeInTheDocument()
    expect(button).toHaveTextContent(`${MESSAGE.POST_LIKE}3`)
    expect(button).toBeEnabled()
  })

  it('숫자를 읽지 못하면 조회수와 좋아요 버튼을 그리지 않는다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    statsApi.openPostStats.mockRejectedValue(new Error('실패'))
    renderArticle(post())

    await screen.findByRole('heading', { level: 1 })
    await waitFor(() => expect(screen.queryByRole('button', { name: new RegExp(MESSAGE.POST_LIKE) })).toBeNull())
    expect(screen.queryByText(MESSAGE.POST_VIEWS)).toBeNull()
  })

  it('로그인 기록이 없는 방문자에게는 수정 링크를 보이지 않고 주인인지 묻지도 않는다', async () => {
    renderArticle(post())

    await likeButton()
    expect(screen.queryByRole('link', { name: MESSAGE.POST_EDIT })).toBeNull()
    expect(ownerApi.rpc).not.toHaveBeenCalled()
  })

  it('주인에게는 그 글의 글쓰기 화면으로 가는 수정 링크를 보인다', async () => {
    window.localStorage.setItem(SUPABASE.AUTH_STORAGE_KEY, '{}')
    ownerApi.rpc.mockResolvedValue({ data: true, error: null })
    ownerApi.maybeSingle.mockResolvedValue({ data: { id: 'post-id-1' }, error: null })
    renderArticle(post())

    expect(await screen.findByRole('link', { name: MESSAGE.POST_EDIT })).toHaveAttribute('href', '/write/post-id-1')
  })

  it('로그인했지만 주인이 아닌 사람에게는 수정 링크를 보이지 않는다', async () => {
    window.localStorage.setItem(SUPABASE.AUTH_STORAGE_KEY, '{}')
    ownerApi.rpc.mockResolvedValue({ data: false, error: null })
    renderArticle(post())

    await waitFor(() => expect(ownerApi.rpc).toHaveBeenCalledWith('is_owner'))
    await likeButton()
    expect(screen.queryByRole('link', { name: MESSAGE.POST_EDIT })).toBeNull()
    expect(ownerApi.maybeSingle).not.toHaveBeenCalled()
  })
})
