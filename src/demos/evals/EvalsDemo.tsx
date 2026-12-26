import { Play } from 'lucide-react';
import { useState } from 'react';
import { Button, Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useFlags } from '../../hooks/useFlags';
import { useStrings } from '../../i18n/LanguageContext';
import { runCases, score } from './logic';
import { strings } from './strings';

const baseline = [false, false, false];
const visibleRuns = 5;

export function EvalsDemo() {
  const t = useStrings(strings);
  const [edits, flip] = useFlags(baseline);
  const [runs, setRuns] = useState([{ edits: baseline, results: runCases(baseline) }]);

  const last = runs[runs.length - 1];
  const previous = runs[runs.length - 2];
  const best = Math.max(...runs.map((run) => score(run.results)));
  const pending = edits.some((on, i) => on !== last.edits[i]);

  // Names of the cases that changed to the given result in the last run.
  const changedTo = (passed: boolean) =>
    t.names
      .filter((_, i) => last.results[i] === passed && previous.results[i] !== passed)
      .join(', ');

  let message = t.first;
  if (pending) message = t.pending;
  else if (previous) message = t.diff(changedTo(true), changedTo(false));

  return (
    <Demo message={message}>
      <h4>{t.change}</h4>
      <div className="stack">
        {t.edits.map((name, i) => (
          <Toggle key={name} on={edits[i]} onToggle={() => flip(i)}>
            {name}
          </Toggle>
        ))}
      </div>
      <Button icon={Play} onClick={() => setRuns([...runs, { edits, results: runCases(edits) }])}>
        {t.run}
      </Button>
      <table className="runs">
        <thead>
          <tr>
            <th>{t.version}</th>
            <th>{t.cases}</th>
            <th className="num">{t.pass}</th>
          </tr>
        </thead>
        <tbody>
          {runs
            .map(({ results }, i) => (
              <tr key={i} className={score(results) === best ? 'best' : ''}>
                <th>v{i + 1}</th>
                <td>
                  <span className="cases">
                    {results.map((passed, n) => (
                      <i key={n} className={passed ? '' : 'fail'} title={t.names[n]} />
                    ))}
                  </span>
                </td>
                <td className="num">{score(results)}/10</td>
              </tr>
            ))
            .slice(-visibleRuns)}
        </tbody>
      </table>
    </Demo>
  );
}
