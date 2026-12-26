export type Mode = 'always' | 'risky' | 'never';
export type Decision = 'ask' | 'auto' | 'danger';

const irreversible = [3, 5, 7];

export function decide(index: number, mode: Mode): Decision {
  const risky = irreversible.includes(index);
  if (mode === 'always' || (mode === 'risky' && risky)) return 'ask';
  return risky ? 'danger' : 'auto';
}
