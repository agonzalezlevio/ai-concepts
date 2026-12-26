import { ArrowRight, Eye, RotateCcw, Signpost, Terminal } from 'lucide-react';
import { useState } from 'react';
import { Button, Slider } from '../../components/ui/controls';
import { Demo, type Tone } from '../../components/ui/Demo';
import { RichText } from '../../components/ui/RichText';
import { useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';

const phaseIcons = [Signpost, Terminal, Eye];
const phases = phaseIcons.length;

export function AgentDemo() {
  const t = useStrings(strings);
  const [limit, setLimit] = useState(3);
  // Counts every phase of every round, starting at 1.
  const [step, setStep] = useState(4);

  const done = step >= t.rounds.length * phases;
  const stopped = !done && step >= limit * phases;
  const phase = (step - 1) % phases;

  let message = t.working[phase];
  let tone: Tone = 'neutral';
  if (done) {
    message = t.done;
    tone = 'good';
  } else if (stopped) {
    message = t.stopped(limit);
    tone = 'bad';
  }

  return (
    <Demo
      message={message}
      tone={tone}
      controls={
        <Slider
          label={t.limit}
          min={1}
          max={6}
          value={limit}
          onChange={(value) => {
            setLimit(value);
            setStep(Math.min(step, value * phases));
          }}
        />
      }
    >
      <p>
        <RichText text={t.goal} />
      </p>
      <ol className="loop">
        {t.phases.map((name, i) => {
          const Icon = phaseIcons[i];
          return (
            <li key={name} className={i === phase ? 'current' : ''}>
              <Icon />
              {name}
            </li>
          );
        })}
      </ol>
      <ol className="rounds">
        {t.rounds.slice(0, Math.ceil(step / phases)).map(([plan, command, result], round) => {
          const shown = step - round * phases;
          return (
            <li key={round}>
              <b>
                {t.round} {round + 1}
              </b>
              <span>{plan}</span>
              {shown > 1 && <code>{command}</code>}
              {shown > 2 && <span className="seen">{result}</span>}
            </li>
          );
        })}
      </ol>
      <div className="row">
        <Button icon={ArrowRight} disabled={done || stopped} onClick={() => setStep(step + 1)}>
          {t.next}
        </Button>
        <Button icon={RotateCcw} tone="small" onClick={() => setStep(1)}>
          {t.reset}
        </Button>
      </div>
    </Demo>
  );
}
