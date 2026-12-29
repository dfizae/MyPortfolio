import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MESSAGE } from '../../constants/Text'

// DB와 Storage를 부르는 자리만 바꿔 끼워, 저장 흐름이 그림을 언제 올리고 지우는지 본다.
const db = vi.hoisted(() => ({
  result: { data: null as unknown, error: null as { code?: string } | null },
  saved: [] as unknown[],
  // 날짜 주소를 정할 때 읽는 목록(그 날짜로 시작하는 주소)과, 그때 견주지 않은 글의 id
  sameDay: { data: [] as { slug: string }[] | null, error: null as { message: string } | null },
  excluded: [] as string[],
}))
const storage = vi.hoisted(() => ({ upload: vi.fn<(file: File) => Promise<string>>(), remove: vi.fn<(fileName: string) => Promise<void>>() }))

vi.mock('../../utils/supabase.client', () => {
  const query = {
    insert: (values: unknown) => (db.saved.push(values), query),
    update: (values: unknown) => (db.saved.push(values), query),
    delete: () => query,
    eq: () => query,
    select: () => query,
    like: () => query,
    neq: (_column: string, id: string) => (db.excluded.push(id), query),
    single: async () => db.result,
    // 목록을 읽는 질의는 single() 없이 그대로 기다린다.
    then: (resolve: (value: typeof db.sameDay) => void) => resolve(db.sameDay),
  }
  return { supabase: { from: () => query } }
})
vi.mock('../../utils/thumbnail.client', () => ({ uploadThumbnail: storage.upload, removeThumbnail: storage.remove }))
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))

import { toast } from 'sonner'
import { clientAction } from '../../routes/write-post'

const PICKED = new File(['그림'], 'photo.png', { type: 'image/png' })

// jsdom에서는 파일이 든 폼을 Request로 읽을 수 없어, formData()만 가진 요청을 넘긴다.
function act(fields: Record<string, string | File>, id = 'post-1') {
  const form = new FormData()
  const base = { title: '제목', slug: 'turn-server', date: '2026-12-17', category: 'retrospect', summary: '요약', body: '본문', thumbnail: '', savedThumbnail: '' }
  for (const [name, value] of Object.entries({ ...base, ...fields })) form.set(name, value)
  const args = { params: { id }, request: { formData: async () => form } }
  return clientAction(args as unknown as Parameters<typeof clientAction>[0])
}

// 저장 뒤에 옮겨 가는 주소. 옮기지 않으면 null이다.
function location(result: Awaited<ReturnType<typeof clientAction>>) {
  return result instanceof Response ? result.headers.get('Location') : null
}

beforeEach(() => {
  db.result = { data: { id: 'post-1' }, error: null }
  db.saved.length = 0
  db.sameDay = { data: [], error: null }
  db.excluded.length = 0
  storage.upload.mockReset().mockResolvedValue('new-1.webp')
  storage.remove.mockReset().mockResolvedValue()
})

describe('글 저장과 썸네일 (write-post clientAction)', () => {
  it('새로 고른 그림을 먼저 올려 그 파일 이름으로 저장하고, 바꾸기 전의 그림을 지운다', async () => {
    // When
    const result = await act({ thumbnail: 'old-1.webp', savedThumbnail: 'old-1.webp', thumbnailFile: PICKED })

    // Then
    expect(storage.upload).toHaveBeenCalledWith(PICKED)
    expect(db.saved).toEqual([expect.objectContaining({ thumbnail: 'new-1.webp' })])
    expect(storage.remove).toHaveBeenCalledExactlyOnceWith('old-1.webp')
    expect(location(result)).toBe('/write')
  })

  it('그림을 그대로 두면 올리지도 지우지도 않는다', async () => {
    await act({ thumbnail: 'old-1.webp', savedThumbnail: 'old-1.webp' })

    expect(storage.upload).not.toHaveBeenCalled()
    expect(storage.remove).not.toHaveBeenCalled()
    expect(db.saved).toEqual([expect.objectContaining({ thumbnail: 'old-1.webp' })])
  })

  it('썸네일을 지우고 저장하면 글에서 빼고 저장소의 그림도 지운다', async () => {
    await act({ thumbnail: '', savedThumbnail: 'old-1.webp' })

    expect(db.saved).toEqual([expect.objectContaining({ thumbnail: null })])
    expect(storage.remove).toHaveBeenCalledExactlyOnceWith('old-1.webp')
  })

  it('글을 저장하지 못하면 방금 올린 그림을 지우고 바꾸기 전의 그림은 둔다', async () => {
    // Given: 이미 쓰고 있는 주소
    db.result = { data: null, error: { code: '23505' } }

    // When
    const result = await act({ thumbnail: 'old-1.webp', savedThumbnail: 'old-1.webp', thumbnailFile: PICKED })

    // Then
    expect(storage.remove).toHaveBeenCalledExactlyOnceWith('new-1.webp')
    expect(result).toEqual({ errors: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } })
  })

  it('그림을 올리지 못하면 글을 저장하지 않고 썸네일 칸에 알린다', async () => {
    // Given
    storage.upload.mockRejectedValue(new Error('그림이 아니다'))
    vi.spyOn(console, 'error').mockImplementation(() => {})

    // When
    const result = await act({ thumbnailFile: PICKED })

    // Then
    expect(db.saved).toEqual([])
    expect(result).toEqual({ errors: { thumbnailFile: MESSAGE.WRITE_ERROR_THUMBNAIL } })
  })

  it('새 글의 주소를 비우면 글의 날짜로 채우고, 같은 날짜의 주소가 있으면 번호를 붙인다', async () => {
    // Given
    db.sameDay = { data: [{ slug: '2026-12-17' }], error: null }

    // When
    await act({ slug: '' }, 'new')

    // Then
    expect(db.saved).toEqual([expect.objectContaining({ slug: '2026-12-17-2' })])
    expect(db.excluded).toEqual([])
  })

  it('고치는 글의 주소를 비우면 그 글 자신의 주소는 견주지 않고 날짜로 채운다', async () => {
    await act({ slug: '' })

    expect(db.excluded).toEqual(['post-1'])
    expect(db.saved).toEqual([expect.objectContaining({ slug: '2026-12-17' })])
  })

  it('날짜 주소를 정하지 못하면 그림을 올리지 않고 글도 저장하지 않는다', async () => {
    // Given
    db.sameDay = { data: null, error: { message: '읽지 못했다' } }
    vi.spyOn(console, 'error').mockImplementation(() => {})

    // When
    const result = await act({ slug: '', thumbnailFile: PICKED })

    // Then
    expect(storage.upload).not.toHaveBeenCalled()
    expect(db.saved).toEqual([])
    expect(result).toEqual({ errors: {} })
  })

  it('임시저장은 제목과 요약이 비어 있어도, 공개하기를 골라 두었어도 초안으로 저장한다', async () => {
    // When
    const result = await act({ intent: 'draft', published: 'on', title: '', summary: '' })

    // Then
    expect(db.saved).toEqual([expect.objectContaining({ title: '', summary: '', body: '본문', draft: true })])
    expect(toast.success).toHaveBeenCalledWith(MESSAGE.WRITE_SAVED_DRAFT, expect.anything())
    expect(result).toEqual({ errors: {} })
  })

  it('새 글을 임시저장하면 그 글을 고치는 주소로 옮긴다', async () => {
    // Given
    db.result = { data: { id: 'post-9' }, error: null }

    // When
    const result = await act({ intent: 'draft', title: '', summary: '' }, 'new')

    // Then
    expect(location(result)).toBe('/write/post-9')
  })

  it('초안을 저장하면 글쓰기 목록으로 옮긴다', async () => {
    const result = await act({})

    expect(db.saved).toEqual([expect.objectContaining({ draft: true })])
    expect(location(result)).toBe('/write')
  })

  it('공개로 저장하면 그 글의 주소로 옮긴다', async () => {
    const result = await act({ published: 'on' })

    expect(db.saved).toEqual([expect.objectContaining({ draft: false, slug: 'turn-server' })])
    expect(toast.success).toHaveBeenCalledWith(MESSAGE.WRITE_SAVED_PUBLIC, expect.anything())
    expect(location(result)).toBe('/posts/turn-server')
  })

  it('주소를 비운 글을 공개로 저장하면 날짜로 채운 주소로 옮긴다', async () => {
    // Given
    db.sameDay = { data: [{ slug: '2026-12-17' }], error: null }

    // When
    const result = await act({ published: 'on', slug: '' })

    // Then
    expect(location(result)).toBe('/posts/2026-12-17-2')
  })

  it('저장하지 못하면 화면을 옮기지 않는다', async () => {
    // Given
    db.result = { data: null, error: { code: '23505' } }

    // When
    const result = await act({ published: 'on' })

    // Then
    expect(result).toEqual({ errors: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } })
  })

  it('공개하는 글은 제목이나 요약이 비어 있으면 저장하지 않고 그 칸에 알린다', async () => {
    const result = await act({ published: 'on', title: '', summary: '' })

    expect(db.saved).toEqual([])
    expect(result).toEqual({ errors: { title: MESSAGE.WRITE_ERROR_REQUIRED, summary: MESSAGE.WRITE_ERROR_REQUIRED } })
  })

  it('글을 지우면 그 글의 그림도 지운다', async () => {
    // Given
    db.result = { data: { thumbnail: 'old-1.webp' }, error: null }

    // When
    await act({ intent: 'delete' })

    // Then
    expect(storage.remove).toHaveBeenCalledExactlyOnceWith('old-1.webp')
  })
})
