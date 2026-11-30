export type Point = [number, number];
export type PeelCorner = "left" | "right";

// 볼록 다각형에서 side(p) >= 0 인 쪽만 남긴다 (반평면 하나로 자르기).
function clip(polygon: Point[], side: (point: Point) => number): Point[] {
  const result: Point[] = [];
  polygon.forEach((current, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const currentSide = side(current);
    const nextSide = side(next);
    if (currentSide >= 0) result.push(current);
    if ((currentSide > 0 && nextSide < 0) || (currentSide < 0 && nextSide > 0)) {
      const ratio = currentSide / (currentSide - nextSide);
      result.push([current[0] + (next[0] - current[0]) * ratio, current[1] + (next[1] - current[1]) * ratio]);
    }
  });
  return result;
}

// 사각형(width × height)을 아래 모서리에서 대각선 방향으로 distance만큼 벗겨 냈을 때의 두 다각형.
// kept는 아직 붙어 있는 면, flap은 접혀서 넘어온 면이다. 접는 선은 대각선에 수직이고, distance가 대각선 길이면 다 벗겨진다.
export function getPeelPolygons(width: number, height: number, corner: PeelCorner, distance: number): { kept: Point[]; flap: Point[] } {
  const rect: Point[] = [[0, 0], [width, 0], [width, height], [0, height]];
  const diagonal = Math.hypot(width, height);
  if (diagonal === 0 || distance <= 0) return { kept: rect, flap: [] };

  const origin: Point = corner === "right" ? [width, height] : [0, height];
  const direction: Point = corner === "right" ? [-width / diagonal, -height / diagonal] : [width / diagonal, -height / diagonal];
  // 모서리에서 접는 선 쪽으로 잰 거리
  const depth = ([x, y]: Point) => (x - origin[0]) * direction[0] + (y - origin[1]) * direction[1];

  const kept = clip(rect, (point) => depth(point) - distance);
  const peeled = clip(rect, (point) => distance - depth(point));
  // 벗겨진 면을 접는 선에 대해 뒤집으면 접혀 넘어온 면이 된다.
  const flap = peeled.map((point): Point => {
    const offset = 2 * (distance - depth(point));
    return [point[0] + offset * direction[0], point[1] + offset * direction[1]];
  });
  return { kept, flap };
}

// 다각형을 CSS clip-path 값으로 바꾼다. 꼭짓점이 없으면 아무것도 보이지 않게 한다.
export function toClipPath(points: Point[]): string {
  if (points.length === 0) return "inset(50%)";
  return `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;
}
