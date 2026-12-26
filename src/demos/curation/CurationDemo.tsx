import { BookOpen, FileCode, FlaskConical, History, MessageSquare, Scale } from 'lucide-react';
import { Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { RichText } from '../../components/ui/RichText';
import { useFlags } from '../../hooks/useFlags';
import { useStrings } from '../../i18n/LanguageContext';
import { budget, needed, review, sizes } from './logic';
import { strings } from './strings';

const icons = [FileCode, Scale, FlaskConical, MessageSquare, BookOpen, History];
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export function CurationDemo() {
  const t = useStrings(strings);
  const [chosen, flip] = useFlags([true, false, false, true, false, true]);
  const { used, missing, verdict } = review(chosen);

  const message =
    verdict === 'missing'
      ? t.missing(missing.map((i) => lowerFirst(t.pieces[i])).join(', '))
      : t[verdict];

  return (
    <Demo message={message} tone={verdict === 'good' ? 'good' : 'bad'}>
      <p>
        <RichText text={t.task} />
      </p>
      <ul className="switches">
        {t.pieces.map((name, i) => (
          <li key={name}>
            <Toggle icon={icons[i]} on={chosen[i]} onToggle={() => flip(i)}>
              {name}
            </Toggle>
            <span className="num">{sizes[i]}</span>
          </li>
        ))}
      </ul>
      <div className={`budget ${used > budget ? 'over' : ''}`}>
        {sizes.map(
          (size, i) =>
            chosen[i] && (
              <i key={i} className={needed.includes(i) ? '' : 'noise'} style={{ flexGrow: size }} />
            ),
        )}
        <i className="free" style={{ flexGrow: Math.max(0, budget - used) }} />
      </div>
      <p className="num">{t.used(used, budget)}</p>
    </Demo>
  );
}
