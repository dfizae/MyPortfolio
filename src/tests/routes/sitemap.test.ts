import { afterEach, describe, expect, it, vi } from 'vitest'
import { loader } from '../../routes/sitemap'

function respondWithPosts(posts: object[]) {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(posts), { headers: { 'Content-Type': 'application/json' } })))
}

async function readUrls() {
  const response = await loader()
  expect(response.headers.get('Content-Type')).toContain('application/xml')
  return [...(await response.text()).matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sitemap.xml', () => {
  it('글이 없으면 홈과 블로그만 넣는다', async () => {
    respondWithPosts([])
    expect(await readUrls()).toEqual(['/', '/blog'])
  })

  it('공개한 글과 글이 있는 분류 목록을 넣는다', async () => {
    respondWithPosts([{ slug: 'turn-server', title: '제목', date: '2026-12-17', category: 'retrospect', summary: '요약', pinned: false }])
    expect(await readUrls()).toEqual(['/', '/blog', '/retrospect', '/posts/turn-server'])
  })
})
