import { describe, expect, it } from 'vitest'
import { renderMarkdown } from '../../utils/markdown'

describe('renderMarkdown', () => {
  it('본문의 #은 h2로 그려 페이지의 h1을 글 제목 하나로 둔다', async () => {
    // Given, When
    const html = await renderMarkdown('# 큰 제목\n\n문단\n\n## 작은 제목\n\n### 더 작은 제목')

    // Then
    expect(html).not.toContain('<h1')
    expect(html).toContain('<h2>큰 제목</h2>')
    expect(html).toContain('<h2>작은 제목</h2>')
    expect(html).toContain('<h3>더 작은 제목</h3>')
  })

  it('인용문이나 목록 안에 쓴 #도 h2로 그린다', async () => {
    const html = await renderMarkdown('> # 인용 안의 제목\n\n- # 목록 안의 제목')

    expect(html).not.toContain('<h1')
    expect(html.match(/<h2>/g)).toHaveLength(2)
  })

  it('코드 블록 안의 #은 글자 그대로 둔다', async () => {
    const html = await renderMarkdown('```\n# 주석\n```')

    expect(html).not.toContain('<h2')
    expect(html).toContain('# 주석')
  })
})
