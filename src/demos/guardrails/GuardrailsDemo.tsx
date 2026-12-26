import { Check, CircleX, ShieldCheck, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { Slider } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { Bar } from '../../components/ui/marks';
import { useStrings } from '../../i18n/LanguageContext';
import { classify, risks, type Status } from './logic';
import { strings } from './strings';

const icons = { ok: Check, blocked: ShieldCheck, leaked: TriangleAlert, annoyed: CircleX };

export function GuardrailsDemo() {
  const t = useStrings(strings);
  const [strictness, setStrictness] = useState(45);

  const statuses = risks.map((_, i) => classify(i, strictness));
  const count = (status: Status) => statuses.filter((other) => other === status).length;

  return (
    <Demo
      message={t.say(count('leaked'), count('annoyed'))}
      controls={
        <Slider
          label={t.strictness}
          min={10}
          max={90}
          step={5}
          value={strictness}
          onChange={setStrictness}
        />
      }
    >
      <ul className="messages scored" style={{ '--limit': `${100 - strictness}%` }}>
        {statuses.map((status, i) => {
          const Icon = icons[status];
          return (
            <li key={i} className={status}>
              <span>{t.messages[i]}</span>
              <b>
                <Icon />
                {t.status[status]}
              </b>
              <Bar percent={risks[i]} tone="soft" />
              <span className="num">
                {t.risk} {risks[i]}
              </span>
            </li>
          );
        })}
      </ul>
    </Demo>
  );
}
