import { render, screen, waitFor } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { createRoutesStub, Link, useActionData, useLoaderData } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getThumbnailUrl } from '../../../constants/Posts'
import { MESSAGE } from '../../../constants/Text'
import PostEditor from '../../../pages/write/PostEditor'
import type { PostErrors, PostValues } from '../../../utils/postForm'

const POST: PostValues = {
  title: '제목', slug: 'turn-server', date: '2026-12-17', category: 'retrospect', summary: '요약', body: '## 본문', pinned: false, draft: true, thumbnail: null,
}

const NO_ERRORS: PostErrors = {}

// 폼이 보내는 값을 받아 두는 라우트 안에서 그린다. errorsOnSave를 주면 저장이 그 오류로 막힌다.
function setup({ isNew = false, errorsOnSave }: { isNew?: boolean; errorsOnSave?: PostErrors } = {}) {
  const submitted = vi.fn()
  const Stub = createRoutesStub([
    {
      path: '/write/:id',
      Component: () => <PostEditor post={POST} isNew={isNew} errors={useActionData<{ errors: PostErrors }>()?.errors ?? NO_ERRORS} />,
      action: async ({ request }) => {
        submitted(Object.fromEntries(await request.formData()))
        return errorsOnSave ? { errors: errorsOnSave } : null
      },
    },
  ])
  render(<Stub initialEntries={['/write/1']} />)
  return { submitted, user: userEvent.setup() }
}

// 본문 단계에서 글 정보 단계로 넘어간다.
async function goToInfo(user: UserEvent) {
  await user.click(await screen.findByRole('button', { name: MESSAGE.WRITE_NEXT }))
}

describe('글쓰기 폼', () => {
  // jsdom에는 화면을 올리는 기능이 없다. 단계를 옮길 때 맨 위로 올리는지만 본다.
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })
  afterEach(() => vi.restoreAllMocks())

  it('본문 단계에서 시작하고, 다음을 누르면 저장하지 않고 글 정보 단계로 넘어간다', async () => {
    // Given: 본문 단계에는 본문 칸과 다음 버튼만 있다
    const { submitted, user } = setup()
    const body = await screen.findByLabelText(MESSAGE.WRITE_FIELD_BODY)
    expect(screen.getByRole('heading', { level: 2, name: new RegExp(`1/2 ${MESSAGE.WRITE_STEP_BODY}`) })).toBeInTheDocument()
    expect(body).toBeVisible()
    expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE)).not.toBeVisible()
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_SAVE })).toBeNull()
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_PREV })).toBeNull()

    // When
    await goToInfo(user)

    // Then: 글 정보 칸이 보이고 포커스는 맨 위의 단계 제목으로 간다
    expect(submitted).not.toHaveBeenCalled()
    expect(screen.getByRole('heading', { level: 2, name: new RegExp(`2/2 ${MESSAGE.WRITE_STEP_INFO}`) })).toHaveFocus()
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE)).toBeVisible()
    expect(body).not.toBeVisible()
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_NEXT })).toBeNull()
  })

  it('이전을 누르면 본문 단계로 돌아오고 두 단계에 쓴 내용이 남아 있다', async () => {
    // Given
    const { user } = setup()
    await user.type(await screen.findByLabelText(MESSAGE.WRITE_FIELD_BODY), ' 추가')
    await goToInfo(user)
    await user.type(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE), ' 하나')

    // When
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_PREV }))

    // Then
    expect(screen.getByRole('heading', { level: 2, name: new RegExp(MESSAGE.WRITE_STEP_BODY) })).toHaveFocus()
    expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_BODY)).toBeVisible()
    expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_BODY)).toHaveValue('## 본문 추가')
    expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE)).toHaveValue('제목 하나')
  })

  it('글 정보 단계에서 저장을 누르면 본문과 글 정보, 고른 분류를 함께 보낸다', async () => {
    const { submitted, user } = setup()
    await user.type(await screen.findByLabelText(MESSAGE.WRITE_FIELD_BODY), ' 추가')
    await goToInfo(user)
    await user.type(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE), ' 하나')
    await user.click(screen.getByLabelText(MESSAGE.WRITE_FIELD_PUBLISHED))
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_SAVE }))

    expect(submitted).toHaveBeenCalledWith(expect.objectContaining({ title: '제목 하나', slug: 'turn-server', category: 'retrospect', body: '## 본문 추가', published: 'on' }))
    expect(submitted.mock.calls[0][0]).not.toHaveProperty('pinned')
  })

  it('삭제는 확인 창에서 한 번 더 눌러야 보낸다', async () => {
    const { submitted, user } = setup()
    await user.click(await screen.findByRole('button', { name: MESSAGE.WRITE_DELETE }))
    expect(screen.getByRole('alertdialog', { name: MESSAGE.WRITE_DELETE_TITLE })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_DELETE_CANCEL }))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(submitted).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_DELETE }))
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_DELETE }))
    expect(submitted).toHaveBeenCalledWith({ intent: 'delete' })
  })

  it('새 글에는 삭제 버튼이 없고, 저장이 막히면 오류가 난 칸으로 옮겨 이유를 알린다', async () => {
    // Given
    const { user } = setup({ isNew: true, errorsOnSave: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } })
    await goToInfo(user)
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_DELETE })).toBeNull()

    // When
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_SAVE }))

    // Then
    const slug = screen.getByLabelText(MESSAGE.WRITE_FIELD_SLUG)
    await waitFor(() => expect(slug).toBeInvalid())
    expect(slug).toBeVisible()
    expect(slug).toHaveFocus()
    expect(slug).toHaveAccessibleDescription(expect.stringContaining(MESSAGE.WRITE_ERROR_SLUG_TAKEN))
  })

  it('주소를 비워도 저장을 보내고, 저장한 뒤에는 날짜로 채워진 주소를 칸에 보여 준다', async () => {
    // Given: 저장하면 비운 주소가 글의 날짜로 채워지는 라우트
    const submitted = vi.fn()
    let saved = POST
    const Stub = createRoutesStub([
      {
        path: '/write/:id',
        loader: () => saved,
        Component: () => <PostEditor post={useLoaderData<PostValues>()} isNew={false} errors={NO_ERRORS} />,
        action: async ({ request }) => {
          submitted(Object.fromEntries(await request.formData()))
          saved = { ...POST, slug: POST.date }
          return null
        },
      },
    ])
    render(<Stub initialEntries={['/write/1']} />)
    const user = userEvent.setup()
    await goToInfo(user)

    // When
    await user.clear(screen.getByLabelText(MESSAGE.WRITE_FIELD_SLUG))
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_SAVE }))

    // Then
    await waitFor(() => expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_SLUG)).toHaveValue(POST.date))
    expect(submitted).toHaveBeenCalledWith(expect.objectContaining({ slug: '' }))
  })

  it('저장이 막히면 비워 둔 주소 칸을 앞의 주소로 다시 채우지 않는다', async () => {
    // Given
    const { user } = setup({ errorsOnSave: { title: MESSAGE.WRITE_ERROR_REQUIRED } })
    await goToInfo(user)
    const slug = screen.getByLabelText(MESSAGE.WRITE_FIELD_SLUG)

    // When
    await user.clear(slug)
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_SAVE }))

    // Then
    await waitFor(() => expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_TITLE)).toBeInvalid())
    expect(slug).toHaveValue('')
  })

  describe('나가기 확인', () => {
    afterEach(() => vi.unstubAllGlobals())

    function setupWithLink(post: PostValues = POST) {
      const Stub = createRoutesStub([
        {
          path: '/write/:id',
          Component: () => (
            <>
              <PostEditor post={post} isNew={false} errors={{}} />
              <Link to="/blog">밖으로</Link>
            </>
          ),
        },
        { path: '/blog', Component: () => <p>블로그 화면</p> },
      ])
      render(<Stub initialEntries={['/write/1']} />)
      return userEvent.setup()
    }

    it('고친 것이 없으면 묻지 않고 나간다', async () => {
      const user = setupWithLink()
      await user.click(await screen.findByRole('link', { name: '밖으로' }))
      expect(await screen.findByText('블로그 화면')).toBeInTheDocument()
    })

    it('저장하지 않은 내용이 있으면 묻고, 계속 쓰면 내용이 남고 나가면 이동한다', async () => {
      const user = setupWithLink()
      await user.type(await screen.findByLabelText(MESSAGE.WRITE_FIELD_BODY), ' 추가')
      await user.click(screen.getByRole('link', { name: '밖으로' }))
      expect(screen.getByRole('alertdialog', { name: MESSAGE.WRITE_LEAVE_TITLE })).toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_LEAVE_STAY }))
      expect(screen.queryByRole('alertdialog')).toBeNull()
      expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_BODY)).toHaveValue('## 본문 추가')

      await user.click(screen.getByRole('link', { name: '밖으로' }))
      await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_LEAVE }))
      expect(await screen.findByText('블로그 화면')).toBeInTheDocument()
    })

    it('저장된 썸네일을 지우면 미리보기가 사라지고, 저장하지 않고 나갈 때 묻는다', async () => {
      const user = setupWithLink({ ...POST, thumbnail: 'abc-123.webp' })
      await goToInfo(user)
      const remove = screen.getByRole('button', { name: MESSAGE.WRITE_THUMBNAIL_REMOVE })
      expect(document.querySelector(`img[src="${getThumbnailUrl('abc-123.webp')}"]`)).not.toBeNull()

      await user.click(remove)
      expect(document.querySelector('img')).toBeNull()
      expect(screen.queryByRole('button', { name: MESSAGE.WRITE_THUMBNAIL_REMOVE })).toBeNull()
      expect(screen.getByLabelText(MESSAGE.WRITE_FIELD_THUMBNAIL)).toHaveFocus()

      await user.click(screen.getByRole('link', { name: '밖으로' }))
      expect(screen.getByRole('alertdialog', { name: MESSAGE.WRITE_LEAVE_TITLE })).toBeInTheDocument()
    })

    it('새 그림을 고르면 미리보기가 보이고, 저장하지 않고 나갈 때 묻는다', async () => {
      // Given: jsdom에는 미리보기 주소를 만드는 기능이 없다
      vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => 'blob:picked', revokeObjectURL: () => {} }))
      const user = setupWithLink()
      await goToInfo(user)

      // When
      await user.upload(screen.getByLabelText(MESSAGE.WRITE_FIELD_THUMBNAIL), new File(['그림'], 'photo.png', { type: 'image/png' }))

      // Then
      expect(document.querySelector('img[src="blob:picked"]')).not.toBeNull()
      await user.click(screen.getByRole('link', { name: '밖으로' }))
      expect(screen.getByRole('alertdialog', { name: MESSAGE.WRITE_LEAVE_TITLE })).toBeInTheDocument()
    })
  })
})
