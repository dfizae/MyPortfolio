import { describe, expect, it } from 'vitest'
import { formatCount } from '../../utils/formatCount'

describe('formatCount', () => {
  it('세 자리마다 쉼표로 끊고, 천보다 작은 수는 그대로 둔다', () => {
    expect(formatCount(0)).toBe('0')
    expect(formatCount(999)).toBe('999')
    expect(formatCount(1234)).toBe('1,234')
    expect(formatCount(1234567)).toBe('1,234,567')
  })
})
