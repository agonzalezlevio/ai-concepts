import { Check, CircleCheck, CircleX, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';

// Papers without a url are made up.
const papers: { text: string; url?: string }[] = [
  {
    text: 'Adaptive Memory Decay in Recurrent Language Networks. Journal of Applied Neural Memory, 2016.',
  },
  {
    text: 'Attention is not not Explanation. EMNLP, 2019.',
    url: 'https://arxiv.org/abs/1908.04626',
  },
  {
    text: 'Chicken Chicken Chicken: Chicken Chicken. Annals of Improbable Research, 2006.',
    url: 'https://isotropic.org/papers/chicken.pdf',
  },
  {
    text: 'A Unified Benchmark for Factual Recall in Dialogue Systems. Proceedings of the Symposium on Verified Dialogue, 2020.',
  },
];

export function HallucinationDemo() {
  const t = useStrings(strings);
  // Each answer is what the reader said: true means "it exists".
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const done = Object.keys(answers).length;
  const hits = papers.filter((paper, i) => answers[i] === Boolean(paper.url)).length;
  const over = done === papers.length;
  const answer = (index: number, exists: boolean) => setAnswers({ ...answers, [index]: exists });

  return (
    <Demo message={over ? t.end(hits, papers.length) : t.progress(done, papers.length)}>
      <h4>{t.title}</h4>
      <ul className="list">
        {papers.map(({ text, url }, i) => {
          const hit = answers[i] === Boolean(url);
          return (
            <li key={text}>
              <p lang="en">{text}</p>
              {i in answers ? (
                <p className={`verdict ${hit ? 'good' : 'bad'}`}>
                  {hit ? <CircleCheck /> : <CircleX />}
                  <span>
                    <b>{hit ? t.right : t.wrong}</b> {url ? t.isReal : t.isFake}{' '}
                    {url && <a href={url}>{t.open}</a>}
                  </span>
                </p>
              ) : (
                <div className="row">
                  <Button icon={Check} tone="small" onClick={() => answer(i, true)}>
                    {t.real}
                  </Button>
                  <Button icon={X} tone="small" onClick={() => answer(i, false)}>
                    {t.fake}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {over && (
        <Button icon={RotateCcw} onClick={() => setAnswers({})}>
          {t.again}
        </Button>
      )}
    </Demo>
  );
}
