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

  // 굵기마다 사이트 문구의 글자만 담은 작은 글꼴 파일(.site)이 있다. 고정 문구뿐인 화면이 전체 파일(굵기당 약 160 KB)까지 받으면 그 파일이 낡은 것이다.
  test('고정 문구만 있는 화면은 작은 글꼴 파일만 받는다', async ({ page }) => {
    // Given
    const fonts: string[] = []
    page.on('request', (request) => {
      if (request.resourceType() === 'font') fonts.push(request.url())
    })

    // When
    await page.goto('/posts/none-xyz')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForLoadState('networkidle')

    // Then
    expect(fonts.length).toBeGreaterThan(0)
    expect(fonts.filter((url) => !url.includes('.site'))).toEqual([])
  })
})
