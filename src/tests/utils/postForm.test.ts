import { describe, expect, it } from 'vitest'
import { MESSAGE } from '../../constants/Text'
import { parsePostForm } from '../../utils/postForm'

const VALID = { title: ' TURN 서버 ', slug: 'turn-server', date: '2026-12-17', category: 'retrospect', summary: '요약', body: '  들여쓴 본문\n' }

function form(overrides: Record<string, string> = {}) {
  const data = new FormData()
  for (const [name, value] of Object.entries({ ...VALID, ...overrides })) data.set(name, value)
  return data
}

describe('parsePostForm', () => {
  it('앞뒤 공백을 떼고 본문은 그대로 둔다. 공개를 고르지 않으면 초안이다', () => {
    const { values, errors } = parsePostForm(form())
    expect(errors).toEqual({})
    expect(values).toEqual({ ...VALID, title: 'TURN 서버', pinned: false, draft: true })
  })

  it('공개와 대표 글을 고르면 값에 담는다', () => {
    const { values } = parsePostForm(form({ published: 'on', pinned: 'on' }))
    expect(values.draft).toBe(false)
    expect(values.pinned).toBe(true)
  })

  it.each(['Turn-Server', 'turn_server', '-turn', 'turn--server', '글'])('주소 규칙에 맞지 않는 %s는 안내한다', (slug) => {
    expect(parsePostForm(form({ slug })).errors).toEqual({ slug: MESSAGE.WRITE_ERROR_SLUG })
  })

  it('비운 칸과 모르는 분류를 칸마다 알린다', () => {
    const { errors } = parsePostForm(form({ title: ' ', summary: '', date: '', category: 'diary' }))
    expect(Object.keys(errors).sort()).toEqual(['category', 'date', 'summary', 'title'])
  })
})
