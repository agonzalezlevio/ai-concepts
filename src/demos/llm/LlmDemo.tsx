import { Dices } from 'lucide-react';
import { useState } from 'react';
import { Button, Slider } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { Bar } from '../../components/ui/marks';
import { useLanguage, useStrings } from '../../i18n/LanguageContext';
import { generate, probabilities } from './logic';
import { strings } from './strings';

export function LlmDemo() {
  const t = useStrings(strings);
  const { lang } = useLanguage();
  const [temperature, setTemperature] = useState(1);
  const [counts, setCounts] = useState<number[] | null>(null);

  let message = t.high;
  if (temperature === 0) message = t.cold;
  else if (temperature < 0.6) message = t.low;
  else if (temperature <= 1.2) message = t.mid;

  const format = (percent: number) => {
    const digits = percent > 0 && percent < 1 ? 1 : 0;
    return percent.toLocaleString(lang, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  };

  return (
    <Demo
      message={message}
      controls={
        <Slider
          label={t.temperature}
          min={0}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(value) => {
            setTemperature(value);
            setCounts(null);
          }}
        />
      }
    >
      <p className="prompt">{t.prompt}</p>
      <table className="bars">
        <tbody>
          {probabilities(temperature).map((probability, i) => (
            <tr key={i}>
              <th>{t.words[i]}</th>
              <td>
                <Bar percent={probability * 100} tone={i === 0 ? '' : 'soft'} />
              </td>
              <td className="num">{format(probability * 100)} %</td>
              {counts && (
                <td className="num">
                  {counts[i]} {t.times}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <Button icon={Dices} onClick={() => setCounts(generate(temperature, 20))}>
        {t.run}
      </Button>
    </Demo>
  );
}
