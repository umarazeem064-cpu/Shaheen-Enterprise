import { ArrowRight, Moon, Phone, Sun, MessageCircle, Globe, Coins } from 'lucide-react';
import {
  BUSINESS_INFO,
  CURRENCIES,
  CurrencyCode,
  Language,
  TRANSLATIONS,
  buildWhatsAppUrl,
} from '../data/solarData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function Hero({
  lang,
  onLangChange,
  currency,
  onCurrencyChange,
  darkMode,
  onToggleDark,
}: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const isUrdu = lang === 'ur';

  const whatsappHeroUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like information and pricing for a solar power system in Pakistan.`
  );

  return (
    <section
      id="top"
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:pt-6 lg:pb-16">
        {/* Clean Utility Toolbar (Language, Currency, Theme, Nationwide Delivery Notice) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              {t.deliveryNote}
            </span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.shortAddress}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2" dir="ltr">
            {/* Language Switcher */}
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900"
              role="group"
              aria-label="Language selector"
            >
              <Globe className="mx-2 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  lang === 'en'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLangChange('ur')}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  lang === 'ur'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                اردو
              </button>
            </div>

            {/* Currency Selector */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-800 dark:bg-slate-900">
              <Coins className="mr-1.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <label htmlFor="currency-select" className="sr-only">
                Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none dark:text-slate-200"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to daylight mode' : 'Switch to dark mode'}
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Daylight</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
              {t.kicker}
            </p>

            <h1
              className="font-display max-w-xl text-balance text-slate-900 dark:text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                lineHeight: 1.1,
                fontWeight: 800,
                letterSpacing: '-0.025em',
              }}
            >
              {t.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-white"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#catalog"
                className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {t.secondaryCta}
              </a>
            </div>

            {/* Direct Contact Line (Phone & WhatsApp) */}
            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5 text-sm dark:border-slate-800">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-slate-900 transition-colors hover:text-amber-600 dark:text-slate-100 dark:hover:text-amber-400"
              >
                <Phone className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                <span className="font-mono-tabular">{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                |
              </span>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.whatsappLabel}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
              <SafeImage
                src="/src/assets/images/hero_karachi_solar_rooftop_1795773671625.jpg"
                alt="High-efficiency bifacial rooftop solar panel installation in Karachi Pakistan by Shaheen Enterprise"
                eager
                className="h-full w-full object-cover lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-5 text-white">
                <p className="text-xs font-medium text-amber-300">
                  {BUSINESS_INFO.name} · {BUSINESS_INFO.tagline}
                </p>
                <p className="mt-1 text-sm font-medium text-white/95">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Full-Width KPI Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 dark:border-slate-800">
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
              Since 1998
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              28+ Years Engineering Heritage in Pakistan
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
              4.3 ★ (25)
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Verified Google Maps Rating · PECHS Karachi
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              Up to 100%
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Monthly Bill Elimination via Net Metering
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
              All Pakistan
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Karachi, Lahore, Islamabad, Multan & Nationwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
