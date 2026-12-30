import { useState } from 'react';

const MAX_VISIBLE_IDS = 8;

const CATEGORY_META = {
  verify: {
    label: 'Verify before relying',
    shortLabel: 'Verify',
    badgeClass: 'border-amber-200 bg-amber-100 text-amber-900',
    cardBorderClass: 'border-amber-200 bg-amber-50/30',
    accentBarClass: 'bg-amber-500',
    emptyText: 'No conflicts or anomalies requiring verification were found.',
  },
  gaps: {
    label: 'Not in dataset',
    shortLabel: 'Dataset gaps',
    badgeClass: 'border-slate-200 bg-slate-100 text-slate-700',
    cardBorderClass: 'border-slate-200 bg-slate-50/50',
    accentBarClass: 'bg-slate-400',
    emptyText: 'No missing financial-year or record gaps were detected.',
  },
  cleaned: {
    label: 'Cleaned & observed',
    shortLabel: 'Cleaned',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
    cardBorderClass: 'border-slate-200 bg-white',
    accentBarClass: 'bg-violet-500',
    emptyText: 'No formatting cleanups or filing-cycle observations were logged.',
  },
};

function IssueCard({ issue }) {
  const [showAllIds, setShowAllIds] = useState(false);
  const meta = CATEGORY_META[issue.category] ?? CATEGORY_META.cleaned;

  const ids = issue.filingIds ?? [];
  const hasOverflowIds = ids.length > MAX_VISIBLE_IDS && !showAllIds;
  const visibleIds = hasOverflowIds ? ids.slice(0, MAX_VISIBLE_IDS) : ids;

  return (
    <article
      className={`relative overflow-hidden rounded-xl border p-4 pl-5 sm:p-5 sm:pl-6 ${meta.cardBorderClass}`}
    >
      {/* Subtle left category indicator */}
      <span
        className={`absolute top-0 bottom-0 left-0 w-1 ${meta.accentBarClass}`}
        aria-hidden="true"
      />

      {/* Card header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
          <h3 className="wrap-anywhere text-sm font-bold text-slate-900 sm:text-base">
            {issue.title}
          </h3>
        </div>

        {/* Traceable Filing IDs */}
        {ids.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {visibleIds.map((filingId) => (
              <span
                key={`${issue.id}-${filingId}`}
                className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-xs font-medium text-slate-700"
              >
                {filingId}
              </span>
            ))}
            {ids.length > MAX_VISIBLE_IDS && (
              <button
                type="button"
                onClick={() => setShowAllIds((prev) => !prev)}
                className="cursor-pointer rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                {showAllIds
                  ? 'Show less'
                  : `+${ids.length - MAX_VISIBLE_IDS} more`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3-part transparent breakdown */}
      <dl className="mt-3.5 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-3.5 text-xs leading-relaxed md:grid-cols-3">
        <div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            What we found
          </dt>
          <dd className="wrap-anywhere mt-1 text-slate-700">
            {issue.whatWeFound}
          </dd>
        </div>

        <div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            Why it matters
          </dt>
          <dd className="wrap-anywhere mt-1 text-slate-700">
            {issue.whyItMatters}
          </dd>
        </div>

        <div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            How this page handled it
          </dt>
          <dd className="wrap-anywhere mt-1 font-medium text-slate-800">
            {issue.howHandled}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function DataIssuesPanel({ issues, issueCounts }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const tabs = [
    { id: 'all', label: 'All findings', count: issueCounts.total },
    { id: 'verify', label: 'Verify before relying', count: issueCounts.verify },
    { id: 'gaps', label: 'Not in dataset', count: issueCounts.gaps },
    { id: 'cleaned', label: 'Cleaned & observed', count: issueCounts.cleaned },
  ];

  // Keep 'verify' first, then 'gaps', then 'cleaned' when viewing All
  const categoryOrder = { verify: 0, gaps: 1, cleaned: 2 };
  const filteredIssues = (
    activeCategory === 'all'
      ? [...issues].sort(
          (a, b) =>
            (categoryOrder[a.category] ?? 9) - (categoryOrder[b.category] ?? 9)
        )
      : issues.filter((issue) => issue.category === activeCategory)
  );

  return (
    <section
      id="data-issues"
      className="scroll-mt-28 lg:scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Data Quality &amp; Handling Log
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Every anomaly, dataset gap, and cleanup detected automatically from
            the filings—without altering unverified numbers or assuming missing
            records.
          </p>
        </div>

        <div className="num-tabular rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
          {issueCounts.total}{' '}
          {issueCounts.total === 1 ? 'finding' : 'findings'} total
        </div>
      </div>

      {/* Filter Tabs */}
      {issues.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter data findings by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`num-tabular rounded-full px-1.5 py-0.5 text-xs ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Issues list */}
      {issues.length === 0 ? (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 text-center">
          <p className="text-sm font-semibold text-emerald-900">
            No data anomalies, missing-year gaps, or formatting issues detected
          </p>
          <p className="mt-1 text-xs text-emerald-800/90">
            All filings in this dataset passed automated consistency checks.
          </p>
        </div>
      ) : filteredIssues.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          {CATEGORY_META[activeCategory]?.emptyText ??
            'No findings in this category.'}
        </div>
      ) : (
        <div className="mt-5 space-y-3.5">
          {filteredIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </section>
  );
}
