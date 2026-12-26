import { useEffect, useState, type RefObject } from 'react';

type Tokenizer = typeof import('gpt-tokenizer/encoding/o200k_base');

// The vocabulary weighs about 2 MB, so it loads only when the demo gets close.
export function useTokenizer(target: RefObject<HTMLElement | null>) {
  const [tokenizer, setTokenizer] = useState<Tokenizer | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!target.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import('gpt-tokenizer/encoding/o200k_base').then(setTokenizer, () => setFailed(true));
      },
      { rootMargin: '800px' },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [target]);

  return { tokenizer, failed };
}
