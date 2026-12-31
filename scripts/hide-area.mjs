// 사진에 비친 얼굴처럼 가려야 하는 곳을 주변의 어두운 색으로 덮는다. (흐리게 하지 않고 덮어서 되살릴 수 없다)
// points: 1200×1600 사진에서 덮을 곳의 꼭짓점 [x, y], color: 덮을 색
export function hideArea({ points, color }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600">
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4"/></filter>
    <polygon points="${points.map((point) => point.join(",")).join(" ")}" fill="${color}" filter="url(#soft)"/>
  </svg>`;
  return { input: Buffer.from(svg) };
}
