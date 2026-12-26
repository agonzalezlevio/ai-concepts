import { sample } from '../sample';

// Example scores. A real model gives one to every token it knows.
const scores = [4.2, 2.9, 2.2, 1.6, -1.5];

// Softmax with temperature. At 0 the top score takes everything.
export function probabilities(temperature: number): number[] {
  if (temperature === 0) {
    const top = Math.max(...scores);
    return scores.map((score) => (score === top ? 1 : 0));
  }
  const weights = scores.map((score) => Math.exp(score / temperature));
  const total = weights.reduce((a, b) => a + b);
  return weights.map((weight) => weight / total);
}

export function generate(temperature: number, times: number): number[] {
  const options = Object.fromEntries(probabilities(temperature).entries());
  const counts = scores.map(() => 0);
  for (let i = 0; i < times; i++) counts[Number(sample(options))]++;
  return counts;
}
