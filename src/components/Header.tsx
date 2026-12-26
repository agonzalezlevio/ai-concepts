import { GraduationCap, Languages, Menu, X } from 'lucide-react';
import { useRef } from 'react';
import { conceptIds, parts } from '../data/outline';
import { useCurrentSection } from '../hooks/useCurrentSection';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../i18n/LanguageContext';
import { ConceptIndex } from './ConceptIndex';

const sections = [...parts.map(({ id }) => `part-${id}`), 'quiz'];

export function Header() {
  const { lang, t, switchLang } = useLanguage();
  const { tried } = useProgress();
  const current = useCurrentSection(sections);
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <>
      <header className="top">
        <a className="brand" href="#top">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />
          {t.brand}
        </a>
        <nav aria-label={t.navLabel}>
          {parts.map(({ id }) => (
            <a
              key={id}
              href={`#part-${id}`}
              aria-current={current === `part-${id}` ? 'true' : undefined}
            >
              {t.parts[id][0]}
            </a>
          ))}
          <a href="#quiz" aria-current={current === 'quiz' ? 'true' : undefined}>
            {t.quizNav}
          </a>
        </nav>
        <button
          type="button"
          className="lang"
          lang={lang === 'es' ? 'en' : 'es'}
          onClick={switchLang}
        >
          <Languages />
          {t.switchLang}
        </button>
        <button
          type="button"
          className="open-menu"
          aria-label={t.menu}
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog
        ref={menu}
        className="menu"
        aria-label={t.menu}
        onClick={(event) => {
          // Any link inside the menu also closes it.
          if ((event.target as Element).closest('a')) menu.current?.close();
        }}
      >
        <div className="menu-top">
          <p>{t.progress(tried.size, conceptIds.length)}</p>
          <button
            type="button"
            className="close-menu"
            aria-label={t.close}
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <ConceptIndex />
        <a className="menu-quiz" href="#quiz">
          <GraduationCap />
          {t.quizNav}
        </a>
      </dialog>
    </>
  );
}
