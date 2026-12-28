import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { PostSummary } from '../../constants/Posts'
import { getNavCategoryIds, getPost, getPostSummaries } from '../../utils/posts.server'

// DB에 보내는 요청을 가로채 주소를 확인하고 정해 둔 응답을 돌려준다.
const fetchMock = vi.fn<typeof fetch>()

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }))
}

function requestedUrl() {
  return new URL(String(fetchMock.mock.calls[0][0]))
}

const post = (overrides: Partial<PostSummary> = {}): PostSummary => ({
  slug: 'turn-server',
  title: '제목',
  date: '2026-11-20',
  category: 'retrospect',
  summary: '요약',
  pinned: false,
  thumbnail: null,
  ...overrides,
})

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  fetchMock.mockReset()
})

describe('posts.server', () => {
  it('공개한 글만 최근 날짜 순으로, 썸네일까지 달라고 한다', async () => {
    respond([post({ thumbnail: 'abc-123.webp' })])

    expect(await getPostSummaries()).toEqual([post({ thumbnail: 'abc-123.webp' })])
    expect(requestedUrl().searchParams.get('select')?.split(/,\s*/)).toContain('thumbnail')
    const { pathname, searchParams } = requestedUrl()
    expect(pathname).toBe('/rest/v1/posts')
    expect(searchParams.get('draft')).toBe('eq.false')
    expect(searchParams.get('order')).toBe('date.desc,slug.asc')
  })

  it('본문 마크다운을 HTML로 바꾸고 원문도 함께 준다 (GitHub 표 포함)', async () => {
    respond([{ ...post(), body: '## 소제목\n\n| a | b |\n|---|---|\n| 1 | 2 |\n' }])

    const found = await getPost('turn-server')
    expect(requestedUrl().searchParams.get('slug')).toBe('eq.turn-server')
    expect(requestedUrl().searchParams.get('draft')).toBe('eq.false')
    expect(found?.html).toContain('<h2>소제목</h2>')
    expect(found?.html).toContain('<table>')
    expect(found?.markdown).toBe('## 소제목\n\n| a | b |\n|---|---|\n| 1 | 2 |')
  })

  it('본문에 쓴 HTML 태그는 화면에 넣지 않는다', async () => {
    respond([{ ...post(), body: '앞 <script>alert(1)</script> 뒤\n\n<img src=x onerror=alert(1)>' }])

    const found = await getPost('turn-server')
    expect(found?.html).not.toContain('<script')
    expect(found?.html).not.toContain('<img')
  })

  it('없는 글은 null이다', async () => {
    respond([])
    expect(await getPost('missing')).toBeNull()
  })

  it('DB를 읽지 못하면 빈 목록으로 넘기지 않고 오류를 던진다', async () => {
    respond({ message: 'down' }, 400)
    await expect(getPostSummaries()).rejects.toThrow('글 목록을 읽지 못했다')
  })

  it('응답 없이 멈춘 요청은 끊고 다시 보낸다', async () => {
    // Given: 첫 요청은 끊길 때까지 답하지 않는다
    fetchMock.mockImplementationOnce((_, init) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(init.signal?.reason))
    }))
    respond([post()])

    // When, Then
    expect(await getPostSummaries()).toEqual([post()])
    expect(fetchMock).toHaveBeenCalledTimes(2)
  }, 10_000)

  it('여닫는 창에는 글이 1편 이상인 분류만 공부, 회고, 알고리즘 순서로 넣는다', () => {
    expect(getNavCategoryIds([])).toEqual([])
    expect(getNavCategoryIds([post()])).toEqual(['retrospect'])
    expect(getNavCategoryIds([post({ category: 'algorithm' }), post(), post({ category: 'study' })])).toEqual(['study', 'retrospect', 'algorithm'])
  })
})
