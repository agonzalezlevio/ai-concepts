import { ArrowRight, Calculator, CloudSun, RotateCcw, Send } from 'lucide-react';
import { useState } from 'react';
import { Button, Segmented, Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useFlags } from '../../hooks/useFlags';
import { useStrings } from '../../i18n/LanguageContext';
import { ChatLine } from '../ChatLine';
import { strings } from './strings';

const toolIcons = [CloudSun, Calculator, Send];

export function ToolsDemo() {
  const t = useStrings(strings);
  const [enabled, flip] = useFlags([true, true, false]);
  const [question, setQuestion] = useState(0);
  const [step, setStep] = useState(1);

  const calls = [
    ['get_weather({ city: "Bogotá" })', '{ temp_c: 14, rain: true }'],
    ['calculate({ expression: "2450 * 0.18" })', '{ result: 441 }'],
    [`send_message({ to: "Marta", text: "${t.messageText}" })`, '{ sent: true }'],
  ];
  const [call, result] = calls[question];
  const available = enabled[question];

  const asked = (
    <ChatLine key="asked" role="you" name={t.you}>
      {t.questions[question]}
    </ChatLine>
  );
  const withTool = [
    asked,
    <ChatLine key="call" role="model" name={t.model}>
      <code>{call}</code>
    </ChatLine>,
    <ChatLine key="result" role="program" name={t.program}>
      <code>{result}</code>
    </ChatLine>,
    <ChatLine key="answer" role="model" name={t.model}>
      {t.answers[question]}
    </ChatLine>,
  ];
  const withoutTool = [
    asked,
    <ChatLine key="missing" role="model" name={t.model}>
      {t.missing[question]}
    </ChatLine>,
  ];

  const log = available ? withTool : withoutTool;
  const last = Math.min(step, log.length - 1);
  const ended = last === log.length - 1;
  const stuck = !available && ended;

  return (
    <Demo message={stuck ? t.without : t.say[last]} tone={stuck ? 'bad' : 'neutral'}>
      <h4>{t.available}</h4>
      <div className="row toggles">
        {t.tools.map((name, i) => (
          <Toggle key={name} icon={toolIcons[i]} on={enabled[i]} onToggle={() => flip(i)}>
            {name}
          </Toggle>
        ))}
      </div>
      <Segmented
        long
        options={t.questions.map((text, i) => [i, text])}
        value={question}
        onChange={(next) => {
          setQuestion(next);
          setStep(1);
        }}
      />
      <ul className="chat log">{log.slice(0, last + 1)}</ul>
      {ended ? (
        <Button icon={RotateCcw} onClick={() => setStep(0)}>
          {t.again}
        </Button>
      ) : (
        <Button icon={ArrowRight} onClick={() => setStep(last + 1)}>
          {t.next}
        </Button>
      )}
    </Demo>
  );
}
