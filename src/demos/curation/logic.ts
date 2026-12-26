export const budget = 40;
export const sizes = [14, 6, 5, 12, 30, 6];
export const needed = [0, 1, 2];

const rule = 1;
const oldRule = 5;

export type Verdict = 'over' | 'empty' | 'conflict' | 'missing' | 'noise' | 'good';

export function review(chosen: boolean[]) {
  const used = sizes.reduce((sum, size, i) => sum + (chosen[i] ? size : 0), 0);
  const missing = needed.filter((i) => !chosen[i]);
  const extra = chosen.some((on, i) => on && !needed.includes(i));

  let verdict: Verdict = 'good';
  if (used > budget) verdict = 'over';
  else if (used === 0) verdict = 'empty';
  else if (chosen[rule] && chosen[oldRule]) verdict = 'conflict';
  else if (missing.length > 0) verdict = 'missing';
  else if (extra) verdict = 'noise';
  return { used, missing, verdict };
}
