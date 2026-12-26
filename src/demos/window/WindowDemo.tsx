import { useState } from 'react';
import { Slider, Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useStrings } from '../../i18n/LanguageContext';
import { ChatLine } from '../ChatLine';
import { chatTokens, firstVisible, summaryTokens, systemTokens } from './logic';
import { strings } from './strings';

export function WindowDemo() {
  const t = useStrings(strings);
  const [size, setSize] = useState(24);
  const [summarize, setSummarize] = useState(false);

  const start = firstVisible(size, summarize);
  const compact = summarize && start > 0;
  const remembers = start === 0 || compact;
  const used =
    systemTokens +
    (compact ? summaryTokens : 0) +
    chatTokens.slice(start).reduce((a, b) => a + b, 0);

  const lines = t.chat.map((text, i) => {
    const role = i % 2 ? 'model' : 'you';
    return (
      <ChatLine key={i} role={role} name={t[role]} tokens={chatTokens[i]}>
        {text}
      </ChatLine>
    );
  });

  return (
    <Demo
      message={remembers ? t.safe : t.unsafe}
      tone={remembers ? 'good' : 'bad'}
      controls={<Slider label={t.size} min={14} max={40} value={size} onChange={setSize} />}
    >
      <Toggle on={summarize} onToggle={() => setSummarize(!summarize)}>
        {t.summarize}
      </Toggle>
      {start > 0 && (
        <>
          <h4>{t.outside}</h4>
          <ul className="chat out">{lines.slice(0, start)}</ul>
        </>
      )}
      <h4>
        {t.inside}
        <span className="num">{t.note(used, size)}</span>
      </h4>
      <ul className="chat in">
        <ChatLine role="system" name={t.system[0]} tokens={systemTokens}>
          {t.system[1]}
        </ChatLine>
        {compact && (
          <ChatLine role="system" name={t.summary[0]} tokens={summaryTokens}>
            {t.summary[1]}
          </ChatLine>
        )}
        {lines.slice(start)}
      </ul>
    </Demo>
  );
}
