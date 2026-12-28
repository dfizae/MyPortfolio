import { expect, test } from '@playwright/test'
import { MESSAGE } from '../src/constants/Text'
import { collectPageErrors, expectNoHorizontalOverflow } from './helpers'

test.describe('글 목록', () => {
  test('콘솔 오류와 가로 넘침 없이 열린다', async ({ page }) => {
    // Given
    const errors = collectPageErrors(page)

    // When
    const response = await page.goto('/blog')
    await page.waitForLoadState('networkidle')

    // Then
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1, name: MESSAGE.BLOG_HEADING })).toBeVisible()
    await expectNoHorizontalOverflow(page)
    expect(errors).toEqual([])
  })

  // 공개한 글은 운영 DB에서 읽는다. 글이 한 편도 없을 때도 통과하도록 두 경우를 나눠 본다.
  test('글이 있으면 첫 글의 상세로 가고, 없으면 글이 없다고 알린다', async ({ page }) => {
    // Given
    await page.goto('/blog')
    const main = page.getByRole('main')
    const postLinks = main.locator('a[href^="/posts/"]')

    if ((await postLinks.count()) === 0) {
      // Then (글이 없을 때)
      await expect(main.getByText(MESSAGE.POSTS_EMPTY)).toBeVisible()
      return
    }

    // When (글이 있을 때)
    const href = await postLinks.first().getAttribute('href')
    await postLinks.first().click()

    // Then
    await expect(page).toHaveURL(href ?? '')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expectNoHorizontalOverflow(page)
  })
})
