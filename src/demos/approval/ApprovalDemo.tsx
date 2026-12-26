import {
  ArrowRight,
  CreditCard,
  FileText,
  FlaskConical,
  GitBranch,
  Hand,
  Mail,
  Pencil,
  Search,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import { useState } from 'react';
import { Segmented } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useStrings } from '../../i18n/LanguageContext';
import { decide, type Mode } from './logic';
import { strings } from './strings';

const modes: Mode[] = ['always', 'risky', 'never'];
const icons = { ask: Hand, auto: ArrowRight, danger: TriangleAlert };
const actionIcons = [FileText, Search, Pencil, Mail, FlaskConical, Trash2, GitBranch, CreditCard];

export function ApprovalDemo() {
  const t = useStrings(strings);
  const [mode, setMode] = useState<Mode>('always');

  return (
    <Demo message={t.say[mode]} tone={mode === 'risky' ? 'good' : 'bad'}>
      <h4>{t.question}</h4>
      <Segmented
        long
        options={modes.map((name) => [name, t.modes[name]])}
        value={mode}
        onChange={setMode}
      />
      <ul className="messages">
        {t.actions.map((name, i) => {
          const decision = decide(i, mode);
          const ActionIcon = actionIcons[i];
          const Icon = icons[decision];
          return (
            <li key={name} className={decision}>
              <span>
                <ActionIcon />
                {name}
              </span>
              <b>
                <Icon />
                {t[decision]}
              </b>
            </li>
          );
        })}
      </ul>
    </Demo>
  );
}
