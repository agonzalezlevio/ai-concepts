import '@fontsource/funnel-display/latin-500.css';
import '@fontsource/funnel-display/latin-700.css';
import '@fontsource/funnel-sans/latin-400.css';
import '@fontsource/funnel-sans/latin-600.css';
import '@fontsource/spline-sans-mono/latin-400.css';
import '@fontsource/spline-sans-mono/latin-600.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/controls.css';
import './styles/demos.css';
import './styles/art.css';
import './styles/responsive.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ProgressProvider } from './hooks/useProgress';
import { LanguageProvider } from './i18n/LanguageContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </LanguageProvider>
  </StrictMode>,
);
