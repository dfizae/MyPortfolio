import { expect, type Page } from '@playwright/test'

// 페이지가 화면 너비보다 넓어져 가로 스크롤이 생기지 않았는지 본다.
export async function expectNoHorizontalOverflow(page: Page) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth)
}

// 페이지를 여는 동안 생긴 콘솔 오류와 처리되지 않은 예외를 모은다. goto보다 먼저 부른다.
export function collectPageErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}
