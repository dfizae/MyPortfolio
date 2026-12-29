import { describe, expect, it } from 'vitest'
import { MESSAGE } from '../../constants/Text'
import { parsePostForm, pickDateSlug } from '../../utils/postForm'

const VALID = { title: ' TURN 서버 ', slug: 'turn-server', date: '2026-12-17', category: 'retrospect', summary: '요약', body: '  들여쓴 본문\n' }

function form(overrides: Record<string, string | File> = {}) {
  const data = new FormData()
  for (const [name, value] of Object.entries({ ...VALID, ...overrides })) data.set(name, value)
  return data
}

describe('parsePostForm', () => {
  it('앞뒤 공백을 떼고 본문은 그대로 둔다. 공개를 고르지 않으면 초안이다', () => {
    const { values, file, errors } = parsePostForm(form())
    expect(errors).toEqual({})
    expect(values).toEqual({ ...VALID, title: 'TURN 서버', pinned: false, draft: true, thumbnail: null })
    expect(file).toBeNull()
  })

  it('폼을 보낼 때 \\r\\n으로 바뀐 줄바꿈을 \\n으로 되돌린다', () => {
    const { values } = parsePostForm(form({ body: '## 제목\r\n\r\n본문\r\n', summary: '첫 줄\r\n둘째 줄' }))
    expect(values.body).toBe('## 제목\n\n본문\n')
    expect(values.summary).toBe('첫 줄\n둘째 줄')
  })

  it('공개와 대표 글을 고르면 값에 담는다', () => {
    const { values } = parsePostForm(form({ published: 'on', pinned: 'on' }))
    expect(values.draft).toBe(false)
    expect(values.pinned).toBe(true)
  })

  it('그대로 둘 썸네일의 파일 이름과 새로 고른 그림을 따로 돌려준다. 고르지 않은 빈 파일은 없는 것으로 본다', () => {
    const picked = new File(['그림'], 'photo.png', { type: 'image/png' })

    const kept = parsePostForm(form({ thumbnail: 'abc-123.webp', thumbnailFile: new File([], '') }))
    expect(kept.values.thumbnail).toBe('abc-123.webp')
    expect(kept.file).toBeNull()

    const replaced = parsePostForm(form({ thumbnail: '', thumbnailFile: picked }))
    expect(replaced.values.thumbnail).toBeNull()
    expect(replaced.file?.name).toBe('photo.png')
  })

  it.each(['Turn-Server', 'turn_server', '-turn', 'turn--server', '글'])('주소 규칙에 맞지 않는 %s는 안내한다', (slug) => {
    expect(parsePostForm(form({ slug })).errors).toEqual({ slug: MESSAGE.WRITE_ERROR_SLUG })
  })

  it('주소는 비워도 된다. 비운 주소는 저장할 때 날짜로 채운다', () => {
    const { values, errors } = parsePostForm(form({ slug: ' ' }))
    expect(errors).toEqual({})
    expect(values.slug).toBe('')
  })

  it('공개하는 글은 비운 칸과 모르는 분류를 칸마다 알린다', () => {
    const { errors } = parsePostForm(form({ published: 'on', title: ' ', summary: '', date: '', category: 'diary' }))
    expect(Object.keys(errors).sort()).toEqual(['category', 'date', 'summary', 'title'])
  })

  it('초안은 제목과 요약을 비워도 된다. 날짜와 분류는 초안에도 있어야 한다', () => {
    expect(parsePostForm(form({ title: ' ', summary: '' })).errors).toEqual({})
    expect(Object.keys(parsePostForm(form({ title: '', date: '', category: 'diary' })).errors).sort()).toEqual(['category', 'date'])
  })

  it('임시저장으로 보내면 공개하기를 골라 두었어도 초안이고, 제목과 요약을 비워도 된다', () => {
    const { values, errors } = parsePostForm(form({ intent: 'draft', published: 'on', title: '', summary: '' }))
    expect(values.draft).toBe(true)
    expect(errors).toEqual({})
  })
})

describe('pickDateSlug', () => {
  it.each([
    { taken: [], expected: '2026-12-28' },
    { taken: ['2026-12-28'], expected: '2026-12-28-2' },
    { taken: ['2026-12-28', '2026-12-28-2', '2026-12-28-retro'], expected: '2026-12-28-3' },
    { taken: ['2026-12-28-2'], expected: '2026-12-28' },
  ])('이미 있는 주소가 $taken이면 $expected를 고른다', ({ taken, expected }) => {
    expect(pickDateSlug('2026-12-28', taken)).toBe(expected)
  })
})
