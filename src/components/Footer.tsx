import { Code } from 'lucide-react';
import { WalkingCat } from '../art/Cat';
import { TokenEdge } from '../art/TokenEdge';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="band">
      <TokenEdge />
      <div className="walkway" aria-hidden="true">
        <svg className="walker" viewBox="-12 -26 230 138">
          <WalkingCat />
        </svg>
      </div>
      <p>{t.simulated}</p>
      <a href="https://github.com/agonzalezlevio/ai-concepts">
        <Code />
        {t.code}
      </a>
    </footer>
  );
}
