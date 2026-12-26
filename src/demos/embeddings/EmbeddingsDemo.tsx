import { useState } from 'react';
import { Demo } from '../../components/ui/Demo';
import { Bar } from '../../components/ui/marks';
import { useLanguage, useStrings } from '../../i18n/LanguageContext';
import { neighbours, points } from './logic';
import { strings } from './strings';

export function EmbeddingsDemo() {
  const t = useStrings(strings);
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);

  const near = neighbours(current);
  const [x, y] = points[current];
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const tone = (index: number) => {
    if (index === current) return 'current';
    return near.some((other) => other.i === index) ? 'near' : '';
  };

  return (
    <Demo message={t.say(t.phrases[current], t.phrases[near[0].i])}>
      <p>{t.hint}</p>
      <div className="map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {near.map(({ i, similarity }) => (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={points[i][0]}
              y2={points[i][1]}
              opacity={0.25 + similarity}
            />
          ))}
        </svg>
        {points.map(([left, top], i) => (
          <button
            key={i}
            type="button"
            className={`${tone(i)} ${left > 50 ? 'flip' : ''}`}
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            <i />
            <span>{t.phrases[i]}</span>
          </button>
        ))}
      </div>
      <h4>{t.similar(t.phrases[current])}</h4>
      <table className="bars wide">
        <tbody>
          {near.map(({ i, similarity }) => (
            <tr key={i}>
              <th>{t.phrases[i]}</th>
              <td>
                <Bar percent={similarity * 100} />
              </td>
              <td className="num">{format.format(similarity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Demo>
  );
}
