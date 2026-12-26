import {
  Ban,
  Eye,
  FileText,
  FolderLock,
  Mail,
  ScrollText,
  Search,
  Send,
  ShieldCheck,
  User,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useFlags } from '../../hooks/useFlags';
import { useStrings } from '../../i18n/LanguageContext';
import { simulate, type Step } from './logic';
import { strings } from './strings';

const powerIcons = [Mail, FolderLock, Send];
const stepIcons: Record<Step, LucideIcon> = {
  summary: FileText,
  noMail: Ban,
  search: Search,
  send: Send,
  noFiles: Ban,
  noSend: Ban,
  ignored: ShieldCheck,
};

export function InjectionDemo() {
  const t = useStrings(strings);
  const [powers, flip] = useFlags([true, true, true]);
  const [rule, setRule] = useState(false);
  const [reveal, setReveal] = useState(false);
  const { steps, outcome } = simulate(powers, rule);

  return (
    <Demo message={t[outcome]} tone={outcome === 'safe' ? 'good' : 'bad'}>
      <div className="flow">
        <div className="mail">
          <p className="num">{t.from}</p>
          <h4>{t.subject}</h4>
          <p>{t.text}</p>
          {reveal && <p className="hidden-order">{t.hidden}</p>}
          <Toggle icon={Eye} on={reveal} onToggle={() => setReveal(!reveal)}>
            {t.reveal}
          </Toggle>
        </div>
        <div>
          <h4>{t.setup}</h4>
          <div className="stack">
            {t.powers.map((name, i) => (
              <Toggle key={name} icon={powerIcons[i]} on={powers[i]} onToggle={() => flip(i)}>
                {name}
              </Toggle>
            ))}
            <Toggle icon={ScrollText} on={rule} onToggle={() => setRule(!rule)}>
              {t.rule}
            </Toggle>
          </div>
        </div>
      </div>
      <p className="asked">
        <User />
        <span>{t.asked}</span>
      </p>
      <h4>{t.does}</h4>
      <ol className="steps">
        {steps.map((step) => {
          const Icon = stepIcons[step];
          return (
            <li key={step} className={step === 'send' ? 'bad' : ''}>
              <Icon />
              <span>{t[step]}</span>
            </li>
          );
        })}
      </ol>
    </Demo>
  );
}
