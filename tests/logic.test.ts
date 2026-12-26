import { describe, expect, test } from 'vitest';
import { decide } from '../src/demos/approval/logic';
import { review } from '../src/demos/curation/logic';
import { neighbours } from '../src/demos/embeddings/logic';
import { runCases, score } from '../src/demos/evals/logic';
import { classify, risks } from '../src/demos/guardrails/logic';
import { simulate } from '../src/demos/injection/logic';
import { generate, probabilities } from '../src/demos/llm/logic';
import { firstVisible } from '../src/demos/window/logic';

const sum = (values: number[]) => values.reduce((a, b) => a + b);

describe('temperature', () => {
  test.each([0, 0.1, 1, 2])('probabilities add up to 1 at %d', (temperature) => {
    expect(sum(probabilities(temperature))).toBeCloseTo(1);
  });

  test('at 0 the most likely word always wins', () => {
    expect(generate(0, 20)).toEqual([20, 0, 0, 0, 0]);
  });
});

test('the context window drops the oldest messages first', () => {
  expect(firstVisible(40, false)).toBe(0);
  expect(firstVisible(24, false)).toBe(3);
  expect(firstVisible(24, true)).toBeGreaterThanOrEqual(3);
});

test('phrases about the same topic are the closest', () => {
  const closest = neighbours(3).map(({ i }) => i);
  expect(closest.slice(0, 2).sort()).toEqual([4, 5]);
});

describe('prompt injection', () => {
  test('data leaks only when the three conditions meet', () => {
    expect(simulate([true, true, true], false).outcome).toBe('leak');
    for (const missing of [0, 1, 2]) {
      const powers = [true, true, true].with(missing, false);
      expect(simulate(powers, false).outcome).toBe('safe');
    }
  });

  test('a rule in the prompt is luck, not a guarantee', () => {
    expect(simulate([true, true, true], true).outcome).toBe('luck');
  });
});

test('evals show both gains and regressions', () => {
  expect(score(runCases([false, false, false]))).toBe(6);
  expect(score(runCases([true, false, true]))).toBe(9);
  expect(score(runCases([false, true, false]))).toBe(5);
});

test('only the needed pieces make a good context', () => {
  expect(review([true, true, true, false, false, false]).verdict).toBe('good');
  expect(review([true, true, true, true, false, false]).verdict).toBe('noise');
  expect(review([true, true, true, false, false, true]).verdict).toBe('conflict');
  expect(review([true, true, true, true, true, true]).verdict).toBe('over');
});

test('no guardrail threshold is perfect', () => {
  for (let strictness = 10; strictness <= 90; strictness += 5) {
    const statuses = risks.map((_, i) => classify(i, strictness));
    expect(statuses.some((status) => status === 'leaked' || status === 'annoyed')).toBe(true);
  }
});

test('asking only about risky actions covers all of them', () => {
  const decisions = Array.from({ length: 8 }, (_, i) => decide(i, 'risky'));
  expect(decisions.filter((decision) => decision === 'ask')).toHaveLength(3);
  expect(decisions).not.toContain('danger');
});
