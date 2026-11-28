import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, Language, TRANSLATIONS, buildWhatsAppUrl } from '../data/solarData';

interface QuoteFormSectionProps {
  lang: Language;
  prefilledSize?: string;
  prefilledType?: string;
  prefilledNote?: string;
}

const SYSTEM_TYPES = [
  'Hybrid with Lithium/Tubular Battery',
  'On-Grid Net Metering',
  'Agricultural Tube Well',
  'Products Delivery Only',
];

const SYSTEM_SIZES = ['5 kW', '6 kW', '8 kW', '10 kW', '15 kW', '20 kW+', 'Equipment Only'];

export function QuoteFormSection({
  lang,
  prefilledSize,
  prefilledType,
  prefilledNote,
}: QuoteFormSectionProps) {
  const t = TRANSLATIONS[lang].sections;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [systemType, setSystemType] = useState(SYSTEM_TYPES[0]);
  const [systemSize, setSystemSize] = useState('10 kW');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSize) setSystemSize(prefilledSize);
    if (prefilledType) setSystemType(prefilledType);
    if (prefilledNote) setNotes(prefilledNote);
  }, [prefilledSize, prefilledType, prefilledNote]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid Pakistani phone or WhatsApp number (e.g. 0300 9271169).');
      return;
    }

    setErrorMsg('');
    const message =
      `Assalam-o-Alaikum ${BUSINESS_INFO.name},\n` +
      `I would like a Free Solar Survey & Quotation:\n` +
      `• Name: ${trimmedName}\n` +
      `• Phone / WhatsApp: ${phone.trim()}\n` +
      `• City: ${city}\n` +
      `• System Type: ${systemType}\n` +
      `• System Size: ${systemSize}` +
      (notes.trim() ? `\n• Details: ${notes.trim()}` : '');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);
  }

  return (
    <section
      id="quote-form"
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-slate-50/70 py-16 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              05. Direct Engineering Desk
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.quoteTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.quoteSub}
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Direct Phone & WhatsApp</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono-tabular mt-1 inline-flex items-center gap-2 text-base font-bold text-slate-900 hover:text-amber-600 dark:text-white dark:hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Head Office</p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {BUSINESS_INFO.address}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Nationwide Dispatch</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Same-day dispatch from Karachi warehouse for solar panels, hybrid inverters, and LiFePO4 batteries to Lahore, Islamabad, Rawalpindi, Multan, Faisalabad, Burewala, Vehari, Sahiwal & across Pakistan.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="font-mono-tabular mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="quote-city"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    City (All Pakistan)
                  </label>
                  <select
                    id="quote-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {BUSINESS_INFO.deliveryCities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-type"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    System Type
                  </label>
                  <select
                    id="quote-type"
                    value={systemType}
                    onChange={(e) => setSystemType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {SYSTEM_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-size"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    System Size
                  </label>
                  <select
                    id="quote-size"
                    value={systemSize}
                    onChange={(e) => setSystemSize(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {SYSTEM_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Additional Notes (Roof Type, Current Bill or Specific Brand)
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Looking for 10kW Hybrid with Jinko 585W panels and 5.12kWh Lithium battery in DHA Karachi."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Confirm Survey Request & Prepare WhatsApp Quote</span>
              </button>
            </form>

            {submittedUrl && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/50"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                      Quotation Ready for {fullName} ({city} · {systemSize})
                    </p>
                    <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
                      Click below to send your pre-filled inquiry directly to {BUSINESS_INFO.name} on WhatsApp.
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send on WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
