import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MESSAGE } from '../../constants/Text'

// DB와 Storage를 부르는 자리만 바꿔 끼워, 저장 흐름이 그림을 언제 올리고 지우는지 본다.
const db = vi.hoisted(() => ({
  result: { data: null as unknown, error: null as { code?: string } | null },
  saved: [] as unknown[],
}))
const storage = vi.hoisted(() => ({ upload: vi.fn<(file: File) => Promise<string>>(), remove: vi.fn<(fileName: string) => Promise<void>>() }))

vi.mock('../../utils/supabase.client', () => {
  const query = {
    insert: (values: unknown) => (db.saved.push(values), query),
    update: (values: unknown) => (db.saved.push(values), query),
    delete: () => query,
    eq: () => query,
    select: () => query,
    single: async () => db.result,
  }
  return { supabase: { from: () => query } }
})
vi.mock('../../utils/thumbnail.client', () => ({ uploadThumbnail: storage.upload, removeThumbnail: storage.remove }))
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))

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

beforeEach(() => {
  db.result = { data: { id: 'post-1' }, error: null }
  db.saved.length = 0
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
    expect(result).toEqual({ errors: {} })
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

  it('글을 지우면 그 글의 그림도 지운다', async () => {
    // Given
    db.result = { data: { thumbnail: 'old-1.webp' }, error: null }

    // When
    await act({ intent: 'delete' })

    // Then
    expect(storage.remove).toHaveBeenCalledExactlyOnceWith('old-1.webp')
  })
})
