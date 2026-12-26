import { SittingCat } from '../art/Cat';
import { TokenEdge } from '../art/TokenEdge';
import { QuizDemo } from '../demos/quiz/QuizDemo';
import { strings } from '../demos/quiz/strings';
import { useStrings } from '../i18n/LanguageContext';

export function Quiz() {
  const t = useStrings(strings);
  return (
    <section className="quiz band" id="quiz">
      <TokenEdge />
      <div>
        <h2>{t.title}</h2>
        <svg className="graduate" viewBox="-10 -13 274 264" aria-hidden="true">
          <SittingCat cap />
        </svg>
      </div>
      <div className="demo">
        <QuizDemo />
      </div>
    </section>
  );
}
