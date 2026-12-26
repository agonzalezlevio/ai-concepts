import { CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { RichText } from './RichText';

export type Tone = 'neutral' | 'good' | 'bad';

const toneIcons = { neutral: Info, good: CircleCheck, bad: TriangleAlert };

interface DemoProps {
  /** Sliders and inputs shown above the result. */
  controls?: ReactNode;
  /** One line that says what the reader is seeing. */
  message: string;
  tone?: Tone;
  /** Extra content after the message, such as a link. */
  action?: ReactNode;
  children?: ReactNode;
}

export function Demo({ controls, message, tone = 'neutral', action, children }: DemoProps) {
  const Icon = toneIcons[tone];
  return (
    <>
      {controls && <div className="controls">{controls}</div>}
      {children && <div className="view">{children}</div>}
      <p className="say" data-tone={tone} role="status">
        <Icon />
        <span>
          <RichText text={message} /> {action}
        </span>
      </p>
    </>
  );
}
