import { Dices, Pause, Play, RotateCcw, Undo2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { Bar } from '../../components/ui/marks';
import { useStrings } from '../../i18n/LanguageContext';
import { sample } from '../sample';
import { strings } from './strings';

interface HeroDemoProps {
  writing: boolean;
  onWriting: (writing: boolean) => void;
}

export function HeroDemo({ writing, onWriting }: HeroDemoProps) {
  const t = useStrings(strings);
  const [words, setWords] = useState([t.start, ...t.opening]);

  const last = words[words.length - 1];
  const options = t.next[words.slice(-2).join(' ')] ?? t.next[last] ?? t.next['*'];
  const finished = last === '.';

  // While writing, add one piece at a time until the sentence ends.
  useEffect(() => {
    if (!writing) return;
    if (finished) return onWriting(false);
    const timer = setTimeout(() => setWords((current) => [...current, sample(options)]), 600);
    return () => clearTimeout(timer);
  }, [writing, finished, options, onWriting]);

  function update(next: string[]) {
    onWriting(false);
    setWords(next);
  }

  return (
    <Demo message={finished ? t.done : t.pick}>
      <p className="screen">
        {words.map((word, i) => (
          <span key={i} className="piece">
            {word}
          </span>
        ))}
        {!finished && <span className="piece blank">?</span>}
      </p>
      <div className="choices">
        {!finished && (
          <>
            <h2>{t.question}</h2>
            {Object.entries(options).map(([word, percent]) => (
              <button
                key={word}
                type="button"
                className="choice"
                onClick={() => update([...words, word])}
              >
                <b>{word}</b>
                <Bar percent={percent} />
                <span className="num">{percent} %</span>
              </button>
            ))}
          </>
        )}
      </div>
      <div className="row">
        <Button
          icon={writing ? Pause : Play}
          tone="main"
          disabled={finished}
          onClick={() => onWriting(!writing)}
        >
          {writing ? t.stop : t.complete}
        </Button>
        <Button
          icon={Dices}
          disabled={finished}
          onClick={() => update([...words, sample(options)])}
        >
          {t.auto}
        </Button>
        <Button
          icon={Undo2}
          disabled={words.length === 1}
          onClick={() => update(words.slice(0, -1))}
        >
          {t.undo}
        </Button>
        <Button icon={RotateCcw} onClick={() => update([t.start])}>
          {t.restart}
        </Button>
      </div>
    </Demo>
  );
}
