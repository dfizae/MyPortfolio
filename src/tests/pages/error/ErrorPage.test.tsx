import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { createRoutesStub, data } from 'react-router'
import { ErrorBoundary } from '../../../root'
import { MESSAGE } from '../../../constants/Text'

// root.tsx가 불러오는 전역 CSS는 Tailwind 문법이라 jsdom이 읽지 못하고 경고를 쏟는다. 이 테스트는 스타일을 보지 않는다.
vi.mock('../../../styles/App.css', () => ({}))

const DB_ERROR_MESSAGE = '글을 읽지 못했다: connection refused'

// 루트 라우트(id: root)의 ErrorBoundary가 아래 라우트의 loader가 던진 값을 받는 실제 구조대로 그린다.
function renderAt(path: string) {
  const Stub = createRoutesStub([
    {
      id: 'root',
      path: '/',
      ErrorBoundary,
      loader: () => ({ navCategoryIds: [], pinned: [], recent: [] }),
      children: [
        {
          path: 'posts/:slug',
          Component: () => null,
          loader: () => {
            throw data(null, { status: 404 })
          },
        },
        {
          path: 'blog',
          Component: () => null,
          loader: () => {
            throw new Error(DB_ERROR_MESSAGE)
          },
        },
      ],
    },
  ])
  return render(<Stub initialEntries={[path]} />)
}

describe('없는 주소와 오류 화면', () => {
  it('없는 글이면 찾을 수 없다는 안내와 홈, 블로그로 가는 링크를 보여 준다', async () => {
    // Given, When
    renderAt('/posts/none')

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.ERROR_NOT_FOUND_TITLE })).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.ERROR_NOT_FOUND_GUIDE)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: MESSAGE.POSTS_BACK_HOME })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '/blog')
    expect(screen.queryByRole('link', { name: MESSAGE.ERROR_RETRY })).toBeNull()
  })

  it('등록하지 않은 주소도 찾을 수 없다는 안내를 보여 준다', async () => {
    // Given, When
    renderAt('/no-such-page')

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.ERROR_NOT_FOUND_TITLE })).toBeInTheDocument()
  })

  it('등록하지 않은 주소에서는 글 목록을 받지 못하므로 창에서 글이 없다고 알리지 않는다', async () => {
    // Given
    renderAt('/no-such-page')

    // When
    fireEvent.click(await screen.findByRole('button', { name: MESSAGE.MENU_OPEN }))

    // Then
    const panel = within(screen.getByRole('dialog', { name: MESSAGE.NAV_LABEL }))
    expect(panel.queryByText(MESSAGE.POSTS_EMPTY)).toBeNull()
    expect(panel.getByRole('link', { name: MESSAGE.TITLE_CTA })).toHaveAttribute('href', '/blog')
  })

  it('없는 글 주소에서는 글 목록을 받았으므로 공개한 글이 0편이면 창에서 없다고 알린다', async () => {
    // Given
    renderAt('/posts/none')

    // When
    fireEvent.click(await screen.findByRole('button', { name: MESSAGE.MENU_OPEN }))

    // Then
    expect(within(screen.getByRole('dialog', { name: MESSAGE.NAV_LABEL })).getByText(MESSAGE.POSTS_EMPTY)).toBeInTheDocument()
  })

  it('글을 읽다가 실패하면 열지 못했다는 안내와 같은 주소로 다시 시도하는 링크를 보여 준다', async () => {
    // Given, When
    renderAt('/blog?page=2')

    // Then
    expect(await screen.findByRole('heading', { level: 1, name: MESSAGE.ERROR_FAILED_TITLE })).toBeInTheDocument()
    expect(screen.getByText(MESSAGE.ERROR_FAILED_GUIDE)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: MESSAGE.ERROR_RETRY })).toHaveAttribute('href', '/blog?page=2')
    expect(screen.getByRole('link', { name: MESSAGE.POSTS_BACK_HOME })).toHaveAttribute('href', '/')
  })

  it('오류의 기술적인 내용은 화면에 내보내지 않는다', async () => {
    // Given, When
    renderAt('/blog')

    // Then
    await screen.findByRole('heading', { level: 1, name: MESSAGE.ERROR_FAILED_TITLE })
    expect(screen.queryByText(new RegExp(DB_ERROR_MESSAGE))).toBeNull()
  })

  it('오류 화면에도 헤더가 있어 홈과 메뉴로 갈 수 있다', async () => {
    // Given, When
    renderAt('/posts/none')

    // Then
    expect(await screen.findByRole('link', { name: MESSAGE.TITLE })).toHaveAttribute('href', '/')
    expect(screen.getByRole('button', { name: MESSAGE.MENU_OPEN })).toBeInTheDocument()
  })
})
