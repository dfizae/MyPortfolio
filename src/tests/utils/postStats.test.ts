import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SUPABASE } from '../../constants/Supabase'

// 운영 주소에서만 조회수를 올리므로, 테스트가 도는 주소(jsdom의 localhost)를 운영 주소로 바꿔 가며 본다.
async function loadWithSite(site: string) {
  vi.resetModules()
  vi.doMock('../../constants/HyperLink', () => ({ LINK: { LINK_SITE: site } }))
  return import('../../utils/postStats.client')
}

const HERE = `${window.location.origin}/`
const ELSEWHERE = 'https://example.com/'

const fetchMock = vi.fn()

function respondWith(rows: unknown, ok = true) {
  fetchMock.mockResolvedValue({ ok, status: ok ? 200 : 404, json: () => Promise.resolve(rows) })
}

function calledFunctions() {
  return fetchMock.mock.calls.map(([url]) => String(url).replace(`${SUPABASE.URL}/rest/v1/rpc/`, ''))
}

describe('글의 조회수와 좋아요 수', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
    window.sessionStorage.clear()
    window.localStorage.clear()
  })

  afterEach(() => {
    fetchMock.mockReset()
    vi.unstubAllGlobals()
    vi.doUnmock('../../constants/HyperLink')
  })

  it('운영 주소에서 글을 열면 조회수를 올리고, 같은 탭에서 다시 열면 읽기만 한다', async () => {
    const { openPostStats } = await loadWithSite(HERE)
    respondWith([{ views: 8, likes: 2 }])

    expect(await openPostStats('turn-server')).toEqual({ views: 8, likes: 2 })
    await openPostStats('turn-server')

    expect(calledFunctions()).toEqual(['record_post_view', 'get_post_stats'])
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ post_slug: 'turn-server' })
  })

  it('운영 주소가 아니면(로컬 미리보기, 테스트, 측정) 조회수를 올리지 않고 읽기만 한다', async () => {
    const { openPostStats } = await loadWithSite(ELSEWHERE)
    respondWith([{ views: 8, likes: 2 }])

    await openPostStats('turn-server')

    expect(calledFunctions()).toEqual(['get_post_stats'])
  })

  it('없는 글이라 줄이 오지 않거나 응답이 실패하면 던진다', async () => {
    const { openPostStats } = await loadWithSite(ELSEWHERE)

    respondWith([])
    await expect(openPostStats('no-such-post')).rejects.toThrow()

    respondWith({ message: 'not found' }, false)
    await expect(openPostStats('turn-server')).rejects.toThrow()
  })

  it('좋아요를 누르면 이 브라우저에 눌렀다고 남기고, 다시 누르면 지운다', async () => {
    const { hasLikedPost, likePost } = await loadWithSite(ELSEWHERE)

    respondWith([{ views: 8, likes: 3 }])
    expect(await likePost('turn-server', true)).toEqual({ views: 8, likes: 3 })
    expect(hasLikedPost('turn-server')).toBe(true)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ post_slug: 'turn-server', liked: true })

    respondWith([{ views: 8, likes: 2 }])
    await likePost('turn-server', false)
    expect(hasLikedPost('turn-server')).toBe(false)
  })

  it('좋아요를 반영하지 못하면 눌렀다고 남기지 않는다', async () => {
    const { hasLikedPost, likePost } = await loadWithSite(ELSEWHERE)
    respondWith({ message: 'failed' }, false)

    await expect(likePost('turn-server', true)).rejects.toThrow()
    expect(hasLikedPost('turn-server')).toBe(false)
  })
})
