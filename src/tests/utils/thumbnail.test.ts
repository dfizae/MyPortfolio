import { describe, expect, it, vi } from 'vitest'

// 브라우저용 연결은 만들 때 로그인 상태를 읽으려 한다. 크기 계산만 보므로 연결을 만들지 않는다.
vi.mock('../../utils/supabase.client', () => ({ supabase: {} }))

import { fitWithin } from '../../utils/thumbnail.client'

describe('fitWithin', () => {
  it('긴 쪽이 한도를 넘으면 비율을 지키며 줄인다', () => {
    expect(fitWithin(4000, 3000, 800)).toEqual({ width: 800, height: 600 })
    expect(fitWithin(1170, 2532, 800)).toEqual({ width: 370, height: 800 })
  })

  it('이미 한도 안이면 키우지 않고 그대로 둔다', () => {
    expect(fitWithin(640, 427, 800)).toEqual({ width: 640, height: 427 })
  })
})
