import { Bot, Gauge, Layers, RefreshCw, Repeat, ShieldCheck, Wrench } from 'lucide-react';
import { Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useFlags } from '../../hooks/useFlags';
import { useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';

const icons = [Repeat, Wrench, ShieldCheck, RefreshCw, Gauge, Layers];

export function HarnessDemo() {
  const t = useStrings(strings);
  const [on, flip] = useFlags([true, true, false, true, true, true]);
  const off = on.filter((value) => !value).length;

  let message = t.some(off);
  if (off === 0) message = t.all;
  else if (off === on.length) message = t.none;

  return (
    <Demo message={message} tone={off === 0 ? 'good' : 'bad'}>
      <p>{t.hint}</p>
      <div className="shell">
        <p className="core">
          <Bot />
          {t.model}
        </p>
        <ul>
          {t.pieces.map(([name, working, broken], i) => (
            <li key={name} className={on[i] ? '' : 'off'}>
              <Toggle icon={icons[i]} on={on[i]} onToggle={() => flip(i)}>
                {name}
              </Toggle>
              <p>{on[i] ? working : broken}</p>
            </li>
          ))}
        </ul>
      </div>
    </Demo>
  );
}
