import { useMemo, useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import {
  CurrencyCode,
  Language,
  TRANSLATIONS,
  buildWhatsAppUrl,
  formatCurrency,
} from '../data/solarData';

interface CalculatorSectionProps {
  lang: Language;
  currency: CurrencyCode;
  onApplyRecommendation: (kwLabel: string, systemType: string) => void;
}

type CalcMode = 'bill' | 'appliances';

const NET_METERING_STEPS = [
  {
    step: '01. Free On-Site Survey',
    detail:
      'Our Karachi engineers inspect roof orientation, shading, sanctioned K-Electric / DISCO load, and earthing points.',
  },
  {
    step: '02. Custom 3D & Load Design',
    detail:
      'We engineer string sizing, Tier-1 N-Type panel placement, galvanized L2 elevation, and breaker protection.',
  },
  {
    step: '03. Turnkey Installation',
    detail:
      'Completed within 3–5 days using pure copper DC cabling, surge protection (SPDs), and neat conduit routing.',
  },
  {
    step: '04. Green Meter Activation',
    detail:
      'Full AEDB-certified documentation and bi-directional Green Meter filing for surplus daytime unit export.',
  },
];

export function CalculatorSection({
  lang,
  currency,
  onApplyRecommendation,
}: CalculatorSectionProps) {
  const t = TRANSLATIONS[lang].sections;
  const [mode, setMode] = useState<CalcMode>('bill');
  const [monthlyBillPkr, setMonthlyBillPkr] = useState<number>(65000);

  // Appliance counters
  const [acs, setAcs] = useState<number>(2);
  const [fans, setFans] = useState<number>(6);
  const [fridges, setFridges] = useState<number>(1);
  const [waterPump, setWaterPump] = useState<number>(1);
  const [systemPreference, setSystemPreference] = useState<'hybrid' | 'ongrid'>('hybrid');

  const calculation = useMemo(() => {
    let targetKw = 5;

    if (mode === 'bill') {
      // Average Pakistani peak tariff ~PKR 58-65/unit; 1 kW produces ~125-135 units/month
      const estimatedUnits = monthlyBillPkr / 60;
      const rawKw = estimatedUnits / 128;
      if (rawKw <= 5.5) targetKw = 5;
      else if (rawKw <= 7.2) targetKw = 6;
      else if (rawKw <= 9) targetKw = 8;
      else if (rawKw <= 11.5) targetKw = 10;
      else if (rawKw <= 16.5) targetKw = 15;
      else if (rawKw <= 22) targetKw = 20;
      else targetKw = 25;
    } else {
      // Load calculation: 1.5T Inverter AC ~1.5kW running, fan ~0.075kW, fridge ~0.35kW, pump ~0.8kW
      const runningKw = acs * 1.55 + fans * 0.08 + fridges * 0.35 + waterPump * 0.85 + 0.6;
      if (runningKw <= 4.8) targetKw = 5;
      else if (runningKw <= 6.2) targetKw = 6;
      else if (runningKw <= 8.2) targetKw = 8;
      else if (runningKw <= 10.5) targetKw = 10;
      else if (runningKw <= 15.5) targetKw = 15;
      else targetKw = 20;
    }

    const panelCount = Math.ceil((targetKw * 1000) / 585);
    const monthlyUnits = Math.round(targetKw * 130);
    const estimatedMonthlySavingsPkr = monthlyUnits * 60;
    const batterySuggestion =
      systemPreference === 'hybrid'
        ? targetKw >= 12
          ? '10.24kWh (51.2V 200Ah) Lithium LiFePO4 Bank'
          : '5.12kWh (51.2V 100Ah) Wall Lithium LiFePO4 Battery'
        : 'Grid-Tied Net Metering (No Battery Required)';

    const inverterSuggestion =
      systemPreference === 'hybrid'
        ? `Inverex / Knox ${targetKw}kW Hybrid IP65 Inverter`
        : `Solis / Huawei ${targetKw}kW Three-Phase On-Grid`;

    const estimatedSystemCostPkr =
      systemPreference === 'hybrid'
        ? targetKw * 115000 + (targetKw >= 12 ? 540000 : 285000)
        : targetKw * 108000;

    const paybackYears = (estimatedSystemCostPkr / (estimatedMonthlySavingsPkr * 12)).toFixed(1);

    return {
      targetKw,
      panelCount,
      monthlyUnits,
      estimatedMonthlySavingsPkr,
      batterySuggestion,
      inverterSuggestion,
      estimatedSystemCostPkr,
      paybackYears,
    };
  }, [mode, monthlyBillPkr, acs, fans, fridges, waterPump, systemPreference]);

  const quoteKwLabel = calculation.targetKw >= 20 ? '20 kW+' : `${calculation.targetKw} kW`;
  const quoteTypeLabel =
    systemPreference === 'hybrid'
      ? 'Hybrid with Lithium/Tubular Battery'
      : 'On-Grid Net Metering';

  const whatsappCalcUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Shaheen Enterprise, I used your Solar Calculator:\n` +
      `• Recommended System: ${calculation.targetKw} kW (${systemPreference.toUpperCase()})\n` +
      `• Solar Panels: ${calculation.panelCount}× 585W N-Type Bifacial\n` +
      `• Inverter: ${calculation.inverterSuggestion}\n` +
      `• Backup: ${calculation.batterySuggestion}\n` +
      `• Est. Monthly Savings: ${formatCurrency(calculation.estimatedMonthlySavingsPkr, currency)}\n` +
      `Please share an exact quotation.`
  );

  return (
    <section
      id="calculator"
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-slate-50/70 py-16 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
            03. Sizing & Net Metering
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.calculatorTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {t.calculatorSub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Calculator Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
              <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setMode('bill')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'bill'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  By Monthly Bill (PKR)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('appliances')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'appliances'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  By Home Appliances
                </button>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setSystemPreference('hybrid')}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    systemPreference === 'hybrid'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  Hybrid + Battery
                </button>
                <button
                  type="button"
                  onClick={() => setSystemPreference('ongrid')}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    systemPreference === 'ongrid'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  On-Grid Net Meter
                </button>
              </div>
            </div>

            {mode === 'bill' ? (
              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="monthly-bill-range"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Average Monthly Electricity Bill
                  </label>
                  <span className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                    ₨ {monthlyBillPkr.toLocaleString('en-PK')}
                  </span>
                </div>

                <input
                  id="monthly-bill-range"
                  type="range"
                  min={15000}
                  max={250000}
                  step={5000}
                  value={monthlyBillPkr}
                  onChange={(e) => setMonthlyBillPkr(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer accent-amber-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>₨ 15,000</span>
                  <span>₨ 100,000</span>
                  <span>₨ 250,000+</span>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { label: '1.5-Ton Inverter ACs', value: acs, setter: setAcs, max: 8 },
                  { label: 'Ceiling Fans', value: fans, setter: setFans, max: 20 },
                  { label: 'Refrigerators / Deep Freezers', value: fridges, setter: setFridges, max: 4 },
                  { label: 'Water Motor / Pump', value: waterPump, setter: setWaterPump, max: 3 },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 dark:border-slate-800"
                  >
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {item.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => item.setter(Math.max(0, item.value - 1))}
                        aria-label={`Decrease ${item.label}`}
                        className="flex h-7 w-7 items-center justify-center rounded border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        -
                      </button>
                      <span className="font-mono-tabular w-5 text-center text-sm font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </span>
                      <button
                        type="button"
                        onClick={() => item.setter(Math.min(item.max, item.value + 1))}
                        aria-label={`Increase ${item.label}`}
                        className="flex h-7 w-7 items-center justify-center rounded border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Instant Calculation Output */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Recommended Size</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {calculation.targetKw} kW
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">585W Panels</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  {calculation.panelCount} pcs
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Savings</p>
                <p className="font-mono-tabular mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {formatCurrency(calculation.estimatedMonthlySavingsPkr, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Est. Payback</p>
                <p className="font-mono-tabular mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {calculation.paybackYears} yrs
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Recommended Inverter</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                  {calculation.inverterSuggestion}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Storage / Export</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                  {calculation.batterySuggestion}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Monthly Generation</dt>
                <dd className="font-mono-tabular text-right font-semibold text-slate-800 dark:text-slate-200">
                  ~{calculation.monthlyUnits.toLocaleString()} Units / Month
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappCalcUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Exact Quote on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onApplyRecommendation(quoteKwLabel, quoteTypeLabel)}
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 px-4 py-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Pre-Fill Survey Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4-Step Net Metering Process */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                4-Step Installation & Green Meter Activation
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                End-to-end engineering, structure fabrication, and K-Electric / LESCO / IESCO / MEPCO net metering licensing handled in-house.
              </p>

              <ol className="mt-6 space-y-5">
                {NET_METERING_STEPS.map((item) => (
                  <li key={item.step} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800">
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.step}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-lg bg-slate-50 p-4 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-white">
                AEDB C1 / C2 Compliant Engineering
              </p>
              <p className="mt-1">
                All installations include DC/AC surge arresters, dual earthing rods, and official manufacturer warranty registration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
