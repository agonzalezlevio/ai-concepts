// Hand-placed points, as percentages of the map.
export const points = [
  [8, 7],
  [16, 18],
  [5, 29],
  [92, 40],
  [84, 50],
  [95, 61],
  [14, 73],
  [24, 84],
  [9, 95],
];

// The three closest points, from most to least similar.
export function neighbours(index: number) {
  const [x0, y0] = points[index];
  return points
    .map(([x, y], i) => ({ i, similarity: Math.exp(-Math.hypot(x - x0, y - y0) / 45) }))
    .filter((other) => other.i !== index)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);
}
