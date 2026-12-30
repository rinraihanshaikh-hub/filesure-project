export default function TopBar({
  displayUnit,
  onUnitChange,
  onOpenJsonModal,
  isCustomDataset,
  hasData,
  issueCount = 0,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-none flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 xl:px-10">
        {/* Brand identity */}
        <a
          href="#overview"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white shadow-xs"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M14 17.5h7M17.5 14v7" />
            </svg>
          </span>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-slate-900">
              FILESURE
            </span>
            <span className="hidden border-l border-slate-300 pl-2 text-xs font-medium text-slate-500 sm:inline">
              Company Story
            </span>
          </div>
        </a>

        {/* Quick section links (desktop only to keep mobile uncluttered) */}
        {hasData && (
          <nav
            aria-label="Page sections"
            className="order-last flex w-full items-center gap-1 overflow-x-auto whitespace-nowrap lg:order-none lg:w-auto"
          >
            <a
              href="#overview"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Overview
            </a>
            <a
              href="#trends"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Trends
            </a>
            <a
              href="#timeline"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Timeline
            </a>
            <a
              href="#data-issues"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <span>Data Issues</span>
              {issueCount > 0 && (
                <span className="num-tabular rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800">
                  {issueCount}
                </span>
              )}
            </a>
            <a
              href="#filings-table"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Filings
            </a>
          </nav>
        )}

        {/* Controls: Display unit toggle + Load / Test JSON */}
        <div className="flex shrink-0 items-center gap-2">
          {hasData && (
            <div
              role="group"
              aria-label="Currency display unit"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => onUnitChange('lakhs')}
                aria-pressed={displayUnit === 'lakhs'}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition sm:px-3 ${
                  displayUnit === 'lakhs'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Lakhs
              </button>
              <button
                type="button"
                onClick={() => onUnitChange('crores')}
                aria-pressed={displayUnit === 'crores'}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition sm:px-3 ${
                  displayUnit === 'crores'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Crores
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenJsonModal}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 sm:text-sm ${
              isCustomDataset
                ? 'border-violet-300 bg-violet-50 text-violet-800 hover:bg-violet-100'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 shrink-0"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 4.5C5.1 4.5 4.5 5.3 4.5 6.5v1.8c0 .8-.5 1.4-1.2 1.7.7.3 1.2.9 1.2 1.7v1.8c0 1.2.6 2 2 2" />
              <path d="M13.5 4.5c1.4 0 2 .8 2 2v1.8c0 .8.5 1.4 1.2 1.7-.7.3-1.2.9-1.2 1.7v1.8c0 1.2-.6 2-2 2" />
            </svg>
            <span className="hidden sm:inline">
              {isCustomDataset ? 'Custom JSON' : 'Load / Test JSON'}
            </span>
            <span className="sm:hidden">JSON</span>
          </button>
        </div>
      </div>
    </header>
  );
}
