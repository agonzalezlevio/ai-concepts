import { BookOpen, Lightbulb } from 'lucide-react';
import type { SyntheticEvent } from 'react';
import { conceptIcons, conceptIds, type ConceptId } from '../data/outline';
import { references } from '../data/references';
import { demos } from '../demos';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../i18n/LanguageContext';
import { RichText } from './ui/RichText';

export function Concept({ id }: { id: ConceptId }) {
  const { t } = useLanguage();
  const { markTried } = useProgress();
  const { name, alt, body, tip } = t.concepts[id];
  const Icon = conceptIcons[id];
  const DemoContent = demos[id];
  const sources = references[id];

  function handleUse(event: SyntheticEvent) {
    if ((event.target as Element).closest('button, input, textarea')) markTried(id);
  }

  return (
    <article className="concept" id={id}>
      <div className="text">
        <div className="title">
          <span className="badge">
            <Icon />
          </span>
          <div>
            <h3>
              <span>{conceptIds.indexOf(id) + 1}</span> {name}
            </h3>
            <p className="alt">{alt}</p>
          </div>
        </div>
        {body.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
        <p className="tip">
          <Lightbulb />
          <span>
            <b>{t.tip}.</b> {tip}
          </span>
        </p>
        <div className="source">
          <BookOpen />
          <p>
            {sources.length > 1 ? t.sources : t.source}:{' '}
            {sources.map(({ label, url }) => (
              <a key={url} href={url}>
                {label}
              </a>
            ))}
          </p>
        </div>
      </div>
      <div className={`demo demo-${id}`} onClick={handleUse} onInput={handleUse}>
        <DemoContent />
      </div>
    </article>
  );
}
