import { describe, expect, test } from 'vitest';
import { conceptIds } from '../src/data/outline';
import { references } from '../src/data/references';
import { strings as hero } from '../src/demos/hero/strings';
import { questions } from '../src/demos/quiz/questions';
import { strings as quiz } from '../src/demos/quiz/strings';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';

type Bilingual = { es: object; en: object };
const demoStrings = import.meta.glob<{ strings: Bilingual }>('../src/demos/*/strings.ts', {
  eager: true,
});

// Every path in an object. TypeScript checks keys, this also checks list lengths.
const shape = (value: unknown, path = ''): string[] =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => shape(child, `${path}.${key}`))
    : [path];

describe('translations', () => {
  test('the page has the same texts in both languages', () => {
    expect(shape(es)).toEqual(shape(en));
  });

  test.each(Object.entries(demoStrings).filter(([path]) => !path.includes('/hero/')))(
    '%s has the same texts in both languages',
    (_, { strings }) => {
      expect(shape(strings.es)).toEqual(shape(strings.en));
    },
  );
});

describe('content', () => {
  test('every concept has a source', () => {
    for (const id of conceptIds) expect(references[id].length).toBeGreaterThan(0);
  });

  test.each(['es', 'en'] as const)('hero probabilities add up to about 100 in %s', (lang) => {
    for (const options of Object.values(hero[lang].next)) {
      const total = Object.values(options).reduce((a, b) => a + b);
      expect(total).toBeGreaterThanOrEqual(99);
      expect(total).toBeLessThanOrEqual(100);
    }
  });

  test('every quiz question has a prompt and offers its answer', () => {
    expect(quiz.es.prompts).toHaveLength(questions.length);
    for (const { answer, options } of questions) expect(options).toContain(answer);
  });
});
