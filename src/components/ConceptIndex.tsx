import { Check } from 'lucide-react';
import { conceptIcons, parts } from '../data/outline';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../i18n/LanguageContext';

export function ConceptIndex() {
  const { t } = useLanguage();
  const { tried } = useProgress();

  return (
    <div className="index">
      {parts.map(({ id, concepts }) => (
        <div key={id}>
          <a className="group" href={`#part-${id}`}>
            {t.parts[id][0]}
          </a>
          <ul>
            {concepts.map((concept) => {
              const Icon = conceptIcons[concept];
              return (
                <li key={concept}>
                  <a href={`#${concept}`}>
                    <Icon />
                    <span>{t.concepts[concept].name}</span>
                    {tried.has(concept) && (
                      <span className="done">
                        <Check />
                        <span className="hidden">{t.tried}</span>
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
