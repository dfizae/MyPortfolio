import { expect, test } from '@playwright/test'
import { MESSAGE } from '../src/constants/Text'
import { collectPageErrors, expectNoHorizontalOverflow } from './helpers'

test.describe('홈', () => {
  test('콘솔 오류와 가로 넘침 없이 열린다', async ({ page }) => {
    // Given
    const errors = collectPageErrors(page)

    // When
    const response = await page.goto('/')
    await page.waitForLoadState('networkidle')

    // Then
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(MESSAGE.META_TITLE)
    await expectNoHorizontalOverflow(page)
    expect(errors).toEqual([])
  })

  // 통계 스크립트 주소(/_vercel/insights)는 Vercel에만 있다. 로컬과 CI에서 빌드한 번들이 요청하면 404로 실패한다.
  test('Vercel 밖에서 빌드한 페이지는 방문 통계 스크립트를 요청하지 않는다', async ({ page }) => {
    // Given
    const requested: string[] = []
    page.on('request', (request) => requested.push(request.url()))

    // When
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    // Then
    expect(requested.filter((url) => url.includes('/_vercel/insights'))).toEqual([])
  })

  test('첫 화면의 버튼을 누르면 글 목록으로 간다', async ({ page }) => {
    // Given
    await page.goto('/')

    // When
    await page.getByRole('main').getByRole('link', { name: MESSAGE.TITLE_CTA }).first().click()

    // Then
    await expect(page).toHaveURL('/blog')
    await expect(page.getByRole('heading', { level: 1, name: MESSAGE.BLOG_HEADING })).toBeVisible()
  })

  test('Tab을 처음 누르면 건너뛰는 링크가 나타나고, 누르면 포커스가 본문으로 간다', async ({ page }) => {
    // Given
    await page.goto('/')
    const skipLink = page.getByRole('link', { name: MESSAGE.SKIP_TO_MAIN })

    // When
    await page.keyboard.press('Tab')

    // Then
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeInViewport()

    // When
    await page.keyboard.press('Enter')

    // Then
    await expect(page.getByRole('main')).toBeFocused()
  })

  test('헤더의 버튼으로 창을 열고 글 목록으로 간다', async ({ page }) => {
    // Given
    await page.goto('/')

    // When
    await page.getByRole('button', { name: MESSAGE.MENU_OPEN }).click()
    const panel = page.getByRole('dialog', { name: MESSAGE.NAV_LABEL })

    // Then
    await expect(panel).toBeVisible()

    // When
    await panel.getByRole('link', { name: MESSAGE.TITLE_CTA }).click()

    // Then
    await expect(page).toHaveURL('/blog')
    await expect(panel).toBeHidden()
  })

  test('열린 창은 Esc로 닫히고 포커스가 버튼으로 돌아온다', async ({ page }) => {
    // Given
    await page.goto('/')
    const trigger = page.getByRole('button', { name: MESSAGE.MENU_OPEN })
    await trigger.click()
    const panel = page.getByRole('dialog', { name: MESSAGE.NAV_LABEL })
    await expect(panel).toBeVisible()

    // When
    await page.keyboard.press('Escape')

    // Then
    await expect(panel).toBeHidden()
    await expect(trigger).toBeFocused()
  })
})
