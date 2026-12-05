import { describe, it, expect } from 'vitest';
import { getPeelPolygons, toClipPath } from '../../utils/peel';

describe('getPeelPolygons', () => {

  it('벗겨 낸 길이가 0이면 사각형 전체가 남고 접힌 면은 없다.', () => {
    // Given, When
    const { kept, flap } = getPeelPolygons(100, 100, 'right', 0);

    // Then
    expect(kept).toEqual([[0, 0], [100, 0], [100, 100], [0, 100]]);
    expect(flap).toEqual([]);
  });

  it('오른쪽 아래 모서리를 조금 벗기면 모서리 삼각형이 잘리고, 그 삼각형이 접는 선 안쪽으로 뒤집힌다.', () => {
    // Given: 접는 선이 x + y = 180 이 되는 길이
    const distance = 10 * Math.SQRT2;

    // When
    const { kept, flap } = getPeelPolygons(100, 100, 'right', distance);

    // Then
    expect(kept).toHaveLength(5);
    expect(flap).toHaveLength(3);
    const flippedCorner = flap.find(([x, y]) => Math.abs(x - 80) < 0.001 && Math.abs(y - 80) < 0.001);
    expect(flippedCorner).toBeDefined();
  });

  it('왼쪽 아래 모서리는 좌우가 뒤집힌 모양으로 벗겨진다.', () => {
    // Given, When
    const { flap } = getPeelPolygons(100, 100, 'left', 10 * Math.SQRT2);

    // Then
    const flippedCorner = flap.find(([x, y]) => Math.abs(x - 20) < 0.001 && Math.abs(y - 80) < 0.001);
    expect(flippedCorner).toBeDefined();
  });

  it('대각선 길이만큼 벗기면 남는 면이 없다.', () => {
    // Given, When
    const { kept } = getPeelPolygons(100, 100, 'right', Math.hypot(100, 100) + 1);

    // Then
    expect(kept).toEqual([]);
    expect(toClipPath(kept)).toBe('inset(50%)');
  });
});
