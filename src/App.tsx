import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Part } from './components/Part';
import { Quiz } from './components/Quiz';
import { parts } from './data/outline';

export function App() {
  // The page is built here, so a link to a section must be followed by hand.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        {parts.map((part, i) => (
          <Part key={part.id} part={part} number={i + 1} />
        ))}
        <Quiz />
      </main>
      <Footer />
    </>
  );
}
