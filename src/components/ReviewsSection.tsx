import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS, Language, TRANSLATIONS } from '../data/solarData';
import { SafeImage } from './SafeImage';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const t = TRANSLATIONS[lang].sections;

  return (
    <section
      id="reviews"
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              04. Client Verification
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.reviewsTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.reviewsSub}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
                {BUSINESS_INFO.rating} / 5.0
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {BUSINESS_INFO.reviewCount} Google Reviews
              </p>
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                  <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {review.timeAgo}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  “{review.text}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <SafeImage
                  src={review.avatar}
                  alt={review.reviewer}
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {review.reviewer}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {review.reviewCountLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
