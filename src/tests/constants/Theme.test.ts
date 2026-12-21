import { describe, expect, it } from 'vitest'
import appCss from '../../styles/App.css?raw'
import { THEME_COLOR } from '../../constants/Theme'

describe('브라우저 테두리 색 (theme-color)', () => {
  it('@theme의 --color-night와 같은 값이다', () => {
    // Given
    const night = appCss.match(/--color-night:\s*(#[0-9a-fA-F]{3,8})\s*;/)?.[1]

    // When, Then
    expect(night).toBeDefined()
    expect(THEME_COLOR.toLowerCase()).toBe(night?.toLowerCase())
  })
})
