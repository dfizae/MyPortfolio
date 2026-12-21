import { expect, test } from '@playwright/test'
import { MESSAGE } from '../src/constants/Text'
import { expectNoHorizontalOverflow } from './helpers'

test.describe('없는 주소', () => {
  for (const path of ['/posts/none-xyz', '/asdf']) {
    test(`${path}는 404로 응답하고 안내 화면을 보인다`, async ({ page }) => {
      // Given, When
      const response = await page.goto(path)

      // Then
      expect(response?.status()).toBe(404)
      await expect(page.getByRole('heading', { level: 1, name: MESSAGE.ERROR_NOT_FOUND_TITLE })).toBeVisible()
      await expect(page.getByRole('banner')).toBeVisible()
      await expectNoHorizontalOverflow(page)
    })
  }

  test('안내 화면의 링크로 홈에 돌아간다', async ({ page }) => {
    // Given
    await page.goto('/posts/none-xyz')

    // When
    await page.getByRole('main').getByRole('link', { name: MESSAGE.POSTS_BACK_HOME }).click()

    // Then
    await expect(page).toHaveURL('/')
    await expect(page).toHaveTitle(MESSAGE.META_TITLE)
  })
})
