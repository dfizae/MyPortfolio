import { describe, expect, it } from 'vitest'
import fontsCss from '../../styles/fonts.css?raw'

// 글꼴 선언(src/styles/fonts.css)은 scripts/build-fonts.cjs가 문구에서 만든다.
// 문구를 바꾸고 다시 만들지 않으면 새 글자 때문에 굵기마다 전체 파일(약 160 KB)을 받게 된다. 그 경우를 여기서 잡는다.

type Face = { weight: string; isSite: boolean; ranges: [number, number][] }

function parseFaces(css: string): Face[] {
  return [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => ({
    weight: body.match(/font-weight:\s*(\d+)/)?.[1] ?? '',
    isSite: body.includes('.site.woff2'),
    ranges: (body.match(/unicode-range:\s*([^;]+);/)?.[1] ?? '').split(',').filter(Boolean).map((part) => {
      const [start, end = start] = part.trim().replace('U+', '').split('-')
      return [parseInt(start, 16), parseInt(end, 16)] as [number, number]
    }),
  }))
}

const covers = (face: Face, codePoint: number) => face.ranges.some(([start, end]) => codePoint >= start && codePoint <= end)

// 문구 상수(src/constants)가 내보내는 값에 든 문자열의 글자를 모은다.
function collectChars(value: unknown, chars: Set<number>, seen: WeakSet<object>) {
  if (typeof value === 'string') {
    for (const ch of value) chars.add(ch.codePointAt(0)!)
  } else if (typeof value === 'object' && value !== null && !seen.has(value)) {
    seen.add(value)
    for (const child of Object.values(value)) collectChars(child, chars, seen)
  }
}

const faces = parseFaces(fontsCss)
const siteFaces = faces.filter((face) => face.isSite)

describe('글꼴 선언 (fonts.css)', () => {
  it('화면에서 쓰는 다섯 굵기마다 작은 파일을 전체 파일 뒤에 선언한다', () => {
    // Given
    const weights = ['400', '500', '600', '700', '800']

    // When
    const order = weights.map((weight) => faces.filter((face) => face.weight === weight).map((face) => (face.isSite ? '작은 파일' : '전체 파일')))

    // Then: 범위가 겹치면 뒤에 선언한 것이 먼저 쓰인다
    expect(siteFaces.map((face) => face.weight)).toEqual(weights)
    expect(order).toEqual(weights.map(() => ['전체 파일', '작은 파일']))
  })

  it('문구에 쓰는 글자는 모두 작은 파일의 범위에 있다', () => {
    // Given
    const modules = import.meta.glob('../../constants/*.ts', { eager: true })
    const chars = new Set<number>()
    collectChars(modules, chars, new WeakSet())

    // When: 글꼴에 있는 글자인데 작은 파일의 범위에 없는 것을 찾는다 (글꼴에 없는 기호는 어차피 시스템 글꼴로 그린다)
    const missing = siteFaces.map((site) => {
      const full = faces.find((face) => face.weight === site.weight && !face.isSite)!
      return [...chars].filter((codePoint) => covers(full, codePoint) && !covers(site, codePoint)).map((codePoint) => String.fromCodePoint(codePoint)).join('')
    })

    // Then: 빠진 글자가 있으면 pnpm run fonts:build로 다시 만든다
    expect(chars.size).toBeGreaterThan(100)
    expect(missing).toEqual(siteFaces.map(() => ''))
  })
})
