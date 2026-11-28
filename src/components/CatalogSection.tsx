import { useState } from 'react';
import { MessageCircle, Truck } from 'lucide-react';
import {
  CurrencyCode,
  Language,
  ProductCategory,
  SOLAR_PRODUCTS,
  TRANSLATIONS,
  TURNKEY_PACKAGES,
  buildWhatsAppUrl,
  formatCurrency,
} from '../data/solarData';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  lang: Language;
  currency: CurrencyCode;
}

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'panels', label: 'Solar Panels' },
  { id: 'inverters', label: 'Hybrid & On-Grid Inverters' },
  { id: 'batteries', label: 'Lithium & Tubular Batteries' },
  { id: 'packages', label: 'Complete Packages' },
];

export function CatalogSection({ lang, currency }: CatalogSectionProps) {
  const [activeTab, setActiveTab] = useState<ProductCategory>('all');
  const t = TRANSLATIONS[lang].sections;

  const filteredProducts =
    activeTab === 'all' || activeTab === 'packages'
      ? activeTab === 'packages'
        ? []
        : SOLAR_PRODUCTS
      : SOLAR_PRODUCTS.filter((p) => p.category === activeTab);

  const showPackages = activeTab === 'all' || activeTab === 'packages';

  return (
    <section
      id="catalog"
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              02. Equipment & Turnkey Store
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.catalogTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.catalogSub}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Nationwide Delivery All Over Pakistan</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900"
          role="tablist"
          aria-label="Solar equipment categories"
        >
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hardware Product Grid */}
        {filteredProducts.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const formattedPrice = formatCurrency(product.pricePkr, currency);
              const waUrl = buildWhatsAppUrl(
                `Assalam-o-Alaikum Shaheen Enterprise, I want to order / inquire about: ${product.name} (Listed Price: ${formattedPrice} ${product.unitLabel}). Please confirm stock and Pakistan delivery charges.`
              );

              return (
                <article
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <SafeImage
                      src={product.image}
                      alt={`${product.name} - ${product.brand}`}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 uppercase dark:text-slate-200">
                        {product.brand}
                      </span>
                      <span className="font-mono-tabular">{product.rateNote}</span>
                    </div>

                    <h3 className="font-display mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {product.specLine}
                    </p>

                    <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                      <p className="font-medium text-slate-700 dark:text-slate-300">
                        {product.warranty}
                      </p>
                      <p className="font-medium text-emerald-700 dark:text-emerald-400">
                        Nationwide Delivery All Over Pakistan
                      </p>
                    </div>

                    <div className="mt-auto pt-4">
                      <div className="mb-3 flex items-baseline justify-between">
                        <span className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                          {formattedPrice}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {product.unitLabel}
                        </span>
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                      >
                        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Complete Turnkey System Packages */}
        {showPackages && (
          <div className="mt-12">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-200 pt-8 dark:border-slate-800">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Complete Turnkey Solar System Packages (Supply & Installation)
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Includes Tier-1 Panels, Inverter, Galvanized Structure & Engineering
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {TURNKEY_PACKAGES.map((pkg) => {
                const formattedPrice = formatCurrency(pkg.pricePkr, currency);
                const waUrl = buildWhatsAppUrl(
                  `Assalam-o-Alaikum Shaheen Enterprise, I am interested in the Complete Package: ${pkg.title} (${formattedPrice}). Please share a detailed breakup.`
                );

                return (
                  <article
                    key={pkg.id}
                    className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {pkg.capacity} · {pkg.systemType}
                      </span>
                      <span>All Pakistan Dispatch</span>
                    </div>

                    <h4 className="font-display mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {pkg.title}
                    </h4>

                    <p className="font-mono-tabular mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                      {formattedPrice}
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {pkg.monthlyUnits} · {pkg.idealFor}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">Panels</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200">
                          {pkg.panelsSpec}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">Inverter</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200">
                          {pkg.inverterSpec}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">Battery / Export</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200">
                          {pkg.batterySpec}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">Hardware & Filing</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200">
                          {pkg.mountingAndWiring}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 pt-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                      >
                        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Book Package on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
