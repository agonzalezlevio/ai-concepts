import { Code, Hash, Languages, Smile } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button, Toggle } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useLanguage, useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';
import { useTokenizer } from './useTokenizer';

const samples = [
  'Desafortunadamente, los murciélagos desayunan tardísimo.',
  'Unfortunately, bats have breakfast very late.',
  'for (let i = 0; i < 10; i++) {\n  console.log(i);\n}',
  '¡Hola! 👋🏽 🦇🥐 👩‍🚀',
];
const sampleIcons = [Languages, Languages, Code, Smile];

// Makes spaces and line breaks visible.
const show = (piece: string) => piece.replace(/ /g, '·').replace(/\n/g, '↵');

export function TokenDemo() {
  const t = useStrings(strings);
  const { lang } = useLanguage();
  const [text, setText] = useState(samples[lang === 'es' ? 0 : 1]);
  const [showIds, setShowIds] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const { tokenizer, failed } = useTokenizer(field);

  // Text such as <|endoftext|> must count as plain text here.
  const ids = tokenizer?.encode(text, { disallowedSpecial: new Set() }) ?? [];

  let message = t.loading;
  if (failed) message = t.error;
  else if (tokenizer) message = t.count(ids.length, [...text].length);

  return (
    <Demo
      message={message}
      tone={failed ? 'bad' : 'neutral'}
      controls={
        <>
          <label className="field" htmlFor="token-text">
            {t.label}
          </label>
          <textarea
            ref={field}
            id="token-text"
            rows={3}
            maxLength={600}
            spellCheck={false}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="row">
            {t.samples.map((name, i) => (
              <Button
                key={name}
                icon={sampleIcons[i]}
                tone="small"
                onClick={() => setText(samples[i])}
              >
                {name}
              </Button>
            ))}
          </div>
        </>
      }
    >
      <div className="tiles">
        {tokenizer &&
          ids.map((id, i) => {
            const piece = tokenizer.decode([id]);
            return (
              <span key={i} className={`tile t${i % 4}`}>
                {piece.includes('\uFFFD') ? <span title={t.partial}>◌</span> : show(piece)}
                {showIds && <small>{id}</small>}
              </span>
            );
          })}
      </div>
      <Toggle icon={Hash} on={showIds} onToggle={() => setShowIds(!showIds)}>
        {t.ids}
      </Toggle>
    </Demo>
  );
}
