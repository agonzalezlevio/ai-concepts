import { useState } from 'react';
import { MachineFeet, MachineTop, Plant } from '../art/HeroMachine';
import { conceptIds } from '../data/outline';
import { HeroDemo } from '../demos/hero/HeroDemo';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../i18n/LanguageContext';
import { ConceptIndex } from './ConceptIndex';

export function Hero() {
  const { lang, t } = useLanguage();
  const { tried } = useProgress();
  const [writing, setWriting] = useState(false);

  return (
    <section className="hero">
      <div className="stage band">
        <div className="intro">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
        </div>
        <div className="machine">
          <MachineTop awake={writing} />
          <div className="demo demo-hero">
            {/* A new language starts a new sentence. */}
            <HeroDemo key={lang} writing={writing} onWriting={setWriting} />
          </div>
          <MachineFeet />
          <Plant />
        </div>
      </div>
      <div className="floor band">
        <p>{t.progress(tried.size, conceptIds.length)}</p>
        <ConceptIndex />
      </div>
    </section>
  );
}
