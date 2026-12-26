import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { conceptIcons, type ConceptId } from '../../data/outline';
import { useLanguage, useStrings } from '../../i18n/LanguageContext';
import { questions } from './questions';
import { strings } from './strings';

export function QuizDemo() {
  const t = useStrings(strings);
  const { concepts } = useLanguage().t;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<ConceptId[]>([]);

  const total = questions.length;

  if (index === total) {
    const hits = questions.filter(({ answer }, i) => answers[i] === answer).length;
    return (
      <Demo message={t.end(hits === total)} tone={hits === total ? 'good' : 'neutral'}>
        <p className="score">{t.score(hits, total)}</p>
        <Button
          icon={RotateCcw}
          onClick={() => {
            setIndex(0);
            setAnswers([]);
          }}
        >
          {t.again}
        </Button>
      </Demo>
    );
  }

  const { answer, options } = questions[index];
  const given = answers[index];
  const correct = given === answer;

  const optionTone = (id: ConceptId) => {
    if (!given) return 'option';
    if (id === answer) return 'option good';
    return id === given ? 'option bad' : 'option';
  };

  let message = t.pick;
  if (given) message = correct ? t.right : t.wrong(concepts[answer].name);

  return (
    <Demo
      message={message}
      tone={given ? (correct ? 'good' : 'bad') : 'neutral'}
      action={given && <a href={`#${answer}`}>{t.review}</a>}
    >
      <p className="num">{t.count(index + 1, total)}</p>
      <p className="case">{t.prompts[index]}</p>
      <div className="options">
        {options.map((id) => (
          <Button
            key={id}
            icon={conceptIcons[id]}
            tone={optionTone(id)}
            disabled={Boolean(given)}
            onClick={() => setAnswers([...answers, id])}
          >
            {concepts[id].name}
          </Button>
        ))}
      </div>
      {given && (
        <Button icon={ArrowRight} onClick={() => setIndex(index + 1)}>
          {index + 1 === total ? t.finish : t.next}
        </Button>
      )}
    </Demo>
  );
}
