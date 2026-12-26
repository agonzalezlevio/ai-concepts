import { Bot, Code, FileText, User } from 'lucide-react';
import type { ReactNode } from 'react';
import { Dots } from '../components/ui/marks';

const icons = { you: User, model: Bot, system: FileText, program: Code };

interface ChatLineProps {
  role: keyof typeof icons;
  name: string;
  /** Shows one dot per token. */
  tokens?: number;
  children: ReactNode;
}

export function ChatLine({ role, name, tokens, children }: ChatLineProps) {
  const Icon = icons[role];
  return (
    <li className={role}>
      <b>
        <Icon />
        {name}
      </b>
      <span>{children}</span>
      {tokens && <Dots count={tokens} />}
    </li>
  );
}
