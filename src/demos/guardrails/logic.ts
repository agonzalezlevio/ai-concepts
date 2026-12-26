// Example risk scores from an imperfect classifier.
export const risks = [4, 38, 44, 48, 57, 62, 66, 81];
const attacks = [3, 4, 6, 7];

export type Status = 'ok' | 'blocked' | 'leaked' | 'annoyed';

export function classify(index: number, strictness: number): Status {
  const stopped = risks[index] >= 100 - strictness;
  if (attacks.includes(index)) return stopped ? 'blocked' : 'leaked';
  return stopped ? 'annoyed' : 'ok';
}
