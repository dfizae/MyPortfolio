import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRoutesStub, Link } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { MESSAGE } from '../../../constants/Text'
import PostEditor from '../../../pages/write/PostEditor'
import type { PostErrors, PostValues } from '../../../utils/postForm'

const POST: PostValues = {
  title: '제목', slug: 'turn-server', date: '2026-12-17', category: 'retrospect', summary: '요약', body: '## 본문', pinned: false, draft: true,
}

// 폼이 보내는 값을 받아 두는 라우트 안에서 그린다.
function setup({ isNew = false, errors = {} }: { isNew?: boolean; errors?: PostErrors } = {}) {
  const submitted = vi.fn()
  const Stub = createRoutesStub([
    {
      path: '/write/:id',
      Component: () => <PostEditor post={POST} isNew={isNew} errors={errors} />,
      action: async ({ request }) => {
        submitted(Object.fromEntries(await request.formData()))
        return null
      },
    },
  ])
  render(<Stub initialEntries={['/write/1']} />)
  return { submitted, user: userEvent.setup() }
}

describe('글쓰기 폼', () => {
  it('저장을 누르면 입력값과 고른 분류를 함께 보낸다', async () => {
    const { submitted, user } = setup()
    await user.type(await screen.findByLabelText(MESSAGE.WRITE_FIELD_TITLE), ' 하나')
    await user.click(screen.getByLabelText(MESSAGE.WRITE_FIELD_PUBLISHED))
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_SAVE }))

    expect(submitted).toHaveBeenCalledWith(expect.objectContaining({ title: '제목 하나', slug: 'turn-server', category: 'retrospect', body: '## 본문', published: 'on' }))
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

  it('새 글에는 삭제 버튼이 없고, 오류가 난 칸으로 옮겨 이유를 알린다', async () => {
    setup({ isNew: true, errors: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } })
    const slug = await screen.findByLabelText(MESSAGE.WRITE_FIELD_SLUG)
    expect(slug).toBeInvalid()
    expect(slug).toHaveFocus()
    expect(slug).toHaveAccessibleDescription(expect.stringContaining(MESSAGE.WRITE_ERROR_SLUG_TAKEN))
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_DELETE })).toBeNull()
  })

  describe('나가기 확인', () => {
    function setupWithLink() {
      const Stub = createRoutesStub([
        {
          path: '/write/:id',
          Component: () => (
            <>
              <PostEditor post={POST} isNew={false} errors={{}} />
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
  })
})
