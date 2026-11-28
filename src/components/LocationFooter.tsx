import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, Language, TRANSLATIONS, buildWhatsAppUrl } from '../data/solarData';

interface LocationFooterProps {
  lang: Language;
}

export function LocationFooter({ lang }: LocationFooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const t = TRANSLATIONS[lang].sections;

  const whatsappDirect = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like to visit your PECHS Block-6 Karachi office or inquire about a solar installation.`
  );

  return (
    <>
      <section
        id="location"
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              06. Head Office & Warehouse
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.locationTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.locationSub}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Embedded Google Map */}
            <div className="min-h-[360px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <iframe
                title="Shaheen Enterprise (Pvt.) Ltd Karachi Google Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
                allowFullScreen
              />
            </div>

            {/* Verified Google Maps Office Card */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {BUSINESS_INFO.tagline} · Est. {BUSINESS_INFO.established}
                </p>

                <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Street Address
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                        {BUSINESS_INFO.address}
                      </p>
                      <p className="font-mono-tabular mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        Plus Code: {BUSINESS_INFO.plusCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Opening & Closing Hours
                      </p>
                      <dl className="mt-1.5 space-y-1 text-xs">
                        {BUSINESS_INFO.hours.map((row) => (
                          <div key={row.day} className="flex justify-between gap-4">
                            <dt className="text-slate-600 dark:text-slate-400">{row.day}</dt>
                            <dd
                              className={`font-mono-tabular font-semibold ${
                                row.open
                                  ? 'text-slate-800 dark:text-slate-200'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {row.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular">Call Office</span>
                  </a>

                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-12 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="mt-1 text-xs text-amber-400">
                {BUSINESS_INFO.urduName} · {BUSINESS_INFO.tagline}
              </p>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-400">
                {BUSINESS_INFO.address}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono-tabular font-semibold text-white hover:text-amber-400"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-white uppercase">
                Nationwide Delivery Cities
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Lahore · Karachi · Islamabad · Rawalpindi · Multan · Faisalabad · Burewala · Vehari · Sahiwal · Hyderabad · Sukkur · Peshawar · Quetta & All Pakistan
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-white uppercase">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#projects" className="hover:text-white">
                    Completed Solar Projects
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white">
                    Panels, Inverters & Batteries
                  </a>
                </li>
                <li>
                  <a href="#calculator" className="hover:text-white">
                    Solar Savings Calculator
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="text-left hover:text-white"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p>Verified Google Maps Business · PECHS Block-6, Shahra-e-Faisal, Karachi</p>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3
                id="privacy-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                Privacy Policy — {BUSINESS_INFO.shortName}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                {BUSINESS_INFO.name} respects your privacy. Contact details entered into our Free Site Survey & Quotation Form (name, phone number, city, and solar load specifications) are used strictly to prepare your customized solar proposal and coordinate delivery or engineering inspections.
              </p>
              <p>
                We do not sell, rent, or distribute client information to third-party marketing lists. WhatsApp inquiries initiate direct encrypted communication with our official Karachi office line ({BUSINESS_INFO.phoneDisplay}).
              </p>
              <p>
                For warranty verification or AEDB net metering documentation queries, visit us at {BUSINESS_INFO.address}.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
