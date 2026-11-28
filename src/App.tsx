/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CalculatorSection } from './components/CalculatorSection';
import { CatalogSection } from './components/CatalogSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationFooter } from './components/LocationFooter';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CurrencyCode, Language, SolarProject } from './data/solarData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [prefilledSize, setPrefilledSize] = useState<string | undefined>(undefined);
  const [prefilledType, setPrefilledType] = useState<string | undefined>(undefined);
  const [prefilledNote, setPrefilledNote] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  function scrollToQuoteForm() {
    const el = document.getElementById('quote-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSelectProjectQuote(project: SolarProject) {
    setPrefilledSize(project.quoteSize);
    setPrefilledType(project.quoteType);
    setPrefilledNote(
      `Requesting quote similar to completed project: ${project.title} (${project.panelsInstalled}, ${project.inverterUsed}).`
    );
    scrollToQuoteForm();
  }

  function handleApplyCalculatorRecommendation(kwLabel: string, systemType: string) {
    setPrefilledSize(kwLabel);
    setPrefilledType(systemType);
    setPrefilledNote(
      `Calculated via website Solar Sizing Calculator: ${kwLabel} (${systemType}).`
    );
    scrollToQuoteForm();
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header lang={lang} />
      <main>
        <Hero
          lang={lang}
          onLangChange={setLang}
          currency={currency}
          onCurrencyChange={setCurrency}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((prev) => !prev)}
        />
        <ProjectsSection
          lang={lang}
          currency={currency}
          onSelectProjectQuote={handleSelectProjectQuote}
        />
        <CatalogSection lang={lang} currency={currency} />
        <CalculatorSection
          lang={lang}
          currency={currency}
          onApplyRecommendation={handleApplyCalculatorRecommendation}
        />
        <ReviewsSection lang={lang} />
        <QuoteFormSection
          lang={lang}
          prefilledSize={prefilledSize}
          prefilledType={prefilledType}
          prefilledNote={prefilledNote}
        />
      </main>
      <LocationFooter lang={lang} />
    </div>
  );
}
