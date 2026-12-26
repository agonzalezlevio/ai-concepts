import { FileCheck, FileText } from 'lucide-react';
import { useState } from 'react';
import { Segmented } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';

// Document found for each question. Without a search there is none.
const picks = { none: [-1, -1], good: [0, 1], bad: [3, 2] };
type Mode = keyof typeof picks;
const modes: Mode[] = ['none', 'good', 'bad'];

export function RagDemo() {
  const t = useStrings(strings);
  const [question, setQuestion] = useState(0);
  const [mode, setMode] = useState<Mode>('none');

  const pick = picks[mode][question];
  const found = t.docs[pick];

  return (
    <Demo message={t.say[mode]} tone={mode === 'good' ? 'good' : 'bad'}>
      <Segmented
        long
        options={t.questions.map((text, i) => [i, text])}
        value={question}
        onChange={setQuestion}
      />
      <Segmented
        long
        options={modes.map((name) => [name, t.modes[name]])}
        value={mode}
        onChange={setMode}
      />
      <div className="flow">
        <div>
          <h4>{t.documents}</h4>
          <ul className="docs">
            {t.docs.map(([name, text], i) => (
              <li key={name} className={i === pick ? 'picked' : ''}>
                {i === pick ? <FileCheck /> : <FileText />}
                <span>
                  <b>{name}</b> {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t.context}</h4>
          <div className="sheet">
            <p>
              <b>{t.asked}:</b> {t.questions[question]}
            </p>
            {found && (
              <p>
                <b>{found[0]}:</b> {found[1]}
              </p>
            )}
          </div>
          <h4>{t.answer}</h4>
          <p className="answer">{t.answers[mode][question]}</p>
        </div>
      </div>
    </Demo>
  );
}
