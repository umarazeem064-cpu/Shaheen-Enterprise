import { ArrowUpRight } from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  CurrencyCode,
  Language,
  SolarProject,
  TRANSLATIONS,
  formatCurrency,
} from '../data/solarData';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  lang: Language;
  currency: CurrencyCode;
  onSelectProjectQuote: (project: SolarProject) => void;
}

export function ProjectsSection({
  lang,
  currency,
  onSelectProjectQuote,
}: ProjectsSectionProps) {
  const t = TRANSLATIONS[lang].sections;

  return (
    <section
      id="projects"
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-slate-50/70 py-16 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              01. Field Proven Installations
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.projectsTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.projectsSub}
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            AEDB Compliant · K-Electric & DISCO Net Metering
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {COMPLETED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <SafeImage
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {project.capacity}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.systemType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </div>

                <h3 className="font-display mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500 dark:text-slate-400">Solar Panels</dt>
                    <dd className="text-right font-medium text-slate-800 dark:text-slate-200">
                      {project.panelsInstalled}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500 dark:text-slate-400">Inverter</dt>
                    <dd className="text-right font-medium text-slate-800 dark:text-slate-200">
                      {project.inverterUsed}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500 dark:text-slate-400">Battery Backup</dt>
                    <dd className="text-right font-medium text-slate-800 dark:text-slate-200">
                      {project.batteryBackup}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500 dark:text-slate-400">Net Metering</dt>
                    <dd className="text-right font-medium text-emerald-700 dark:text-emerald-400">
                      {project.netMeteringStatus}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500 dark:text-slate-400">Output & Savings</dt>
                    <dd className="font-mono-tabular text-right font-semibold text-slate-900 dark:text-white">
                      {project.monthlyOutput} (~{formatCurrency(project.monthlySavingsPkr, currency)}/mo)
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProjectQuote(project)}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    <span>Get Quote for Similar System</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
