// Case indexes. Some changes fix one thing and break another.
const failing = [2, 4, 6, 8];
const effects = [
  { fixes: [2, 4], breaks: [] },
  { fixes: [6], breaks: [1, 7] },
  { fixes: [8], breaks: [] },
] as { fixes: number[]; breaks: number[] }[];

export function runCases(edits: boolean[]): boolean[] {
  const active = effects.filter((_, i) => edits[i]);
  return Array.from({ length: 10 }, (_, i) => {
    if (active.some((effect) => effect.breaks.includes(i))) return false;
    return !failing.includes(i) || active.some((effect) => effect.fixes.includes(i));
  });
}

export const score = (results: boolean[]) => results.filter(Boolean).length;
