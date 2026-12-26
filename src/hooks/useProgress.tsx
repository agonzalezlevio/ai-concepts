import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ConceptId } from '../data/outline';

const key = 'tried';

interface ProgressValue {
  tried: ReadonlySet<ConceptId>;
  markTried: (id: ConceptId) => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

const load = () => new Set<ConceptId>(JSON.parse(localStorage.getItem(key) ?? '[]'));

// Remembers which demos the reader has used, in this browser only.
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [tried, setTried] = useState(load);

  function markTried(id: ConceptId) {
    if (tried.has(id)) return;
    const next = new Set(tried).add(id);
    localStorage.setItem(key, JSON.stringify([...next]));
    setTried(next);
  }

  return <ProgressContext value={{ tried, markTried }}>{children}</ProgressContext>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
