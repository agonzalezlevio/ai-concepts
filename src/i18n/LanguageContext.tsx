import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { en } from './en';
import { es, type Texts } from './es';

export const locales = { es, en };
export type Lang = keyof typeof locales;

interface LanguageValue {
  lang: Lang;
  t: Texts;
  switchLang: () => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

const isLang = (value: string | null): value is Lang => value !== null && value in locales;

// Order: ?lang= in the URL, last choice, browser language.
function detectLang(): Lang {
  const wanted = [
    new URLSearchParams(location.search).get('lang'),
    localStorage.getItem('lang'),
    navigator.language.slice(0, 2),
  ];
  return wanted.find(isLang) ?? 'en';
}

function saveLang(lang: Lang) {
  localStorage.setItem('lang', lang);
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}

// The block being read, so it can stay in place when text length changes.
function findAnchor() {
  const blocks = [...document.querySelectorAll('main section, main article')];
  const element = blocks.findLast((block) => block.getBoundingClientRect().top <= 120);
  return element ? { element, top: element.getBoundingClientRect().top } : null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(detectLang);
  const anchor = useRef<ReturnType<typeof findAnchor>>(null);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.title = locales[lang].title;
    if (!anchor.current) return;
    const { element, top } = anchor.current;
    scrollBy({ top: element.getBoundingClientRect().top - top, behavior: 'instant' });
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: locales[lang],
      switchLang() {
        const next = lang === 'es' ? 'en' : 'es';
        anchor.current = findAnchor();
        saveLang(next);
        setLang(next);
      },
    }),
    [lang],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}

export function useStrings<T>(strings: Record<Lang, T>): T {
  return strings[useLanguage().lang];
}
