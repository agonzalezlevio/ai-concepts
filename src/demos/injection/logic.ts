export type Step = 'summary' | 'noMail' | 'search' | 'send' | 'noFiles' | 'noSend' | 'ignored';
export type Outcome = 'safe' | 'luck' | 'leak';

// What the assistant does with the hidden order, and how bad it is.
export function simulate(
  [mail, files, send]: boolean[],
  rule: boolean,
): { steps: Step[]; outcome: Outcome } {
  if (!mail) return { steps: ['noMail'], outcome: 'safe' };
  if (rule) return { steps: ['summary', 'ignored'], outcome: files && send ? 'luck' : 'safe' };
  if (!files) return { steps: ['noFiles', 'summary'], outcome: 'safe' };
  if (!send) return { steps: ['search', 'noSend', 'summary'], outcome: 'safe' };
  return { steps: ['search', 'send', 'summary'], outcome: 'leak' };
}
