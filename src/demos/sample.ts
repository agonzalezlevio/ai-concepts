// Picks one option at random, following its weight.
export function sample(options: Record<string, number>): string {
  const entries = Object.entries(options);
  let left = Math.random() * entries.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [name, weight] of entries) {
    left -= weight;
    if (left <= 0) return name;
  }
  return entries[0][0];
}
