import { scenes } from '../art/scenes';
import { TokenEdge } from '../art/TokenEdge';
import type { Part as PartData } from '../data/outline';
import { useLanguage } from '../i18n/LanguageContext';
import { Concept } from './Concept';

export function Part({ part: { id, concepts }, number }: { part: PartData; number: number }) {
  const { t } = useLanguage();
  const [name, summary] = t.parts[id];
  const Scene = scenes[id];

  return (
    <section className={`part band part-${id}`} id={`part-${id}`}>
      <TokenEdge />
      <header>
        <div>
          <p>
            {t.part} {number}
          </p>
          <h2>{name}</h2>
          <p>{summary}</p>
        </div>
        <Scene />
      </header>
      {concepts.map((concept) => (
        <Concept key={concept} id={concept} />
      ))}
    </section>
  );
}
