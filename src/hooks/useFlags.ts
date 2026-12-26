import { useState } from 'react';

// A row of on/off switches kept in one array.
export function useFlags(initial: boolean[]) {
  const [flags, setFlags] = useState(initial);
  const flip = (index: number) =>
    setFlags((current) => current.map((on, i) => (i === index ? !on : on)));
  return [flags, flip] as const;
}
