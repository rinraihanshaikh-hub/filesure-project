import { useState } from 'react';
import { formatDate, formatInrExact } from '../engine/format';

const NOTE_COLLAPSE_LENGTH = 220;

export default function CompanyHeader({
  summary,
  isCustomDataset,
  onResetOriginal,
}) {
  const [noteExpanded, setNoteExpanded] = useState(false);

  const {
    company,
    note,
    rawFilingCount,
    uniqueFilingCount,
    incorporation,
    earliestAccounts,
    latestAccounts,
    directors,
    storyPoints,
  } = summary;

  const isLongNote = Boolean(note && note.length > NOTE_COLLAPSE_LENGTH);
  const displayedNote =
    isLongNote && !noteExpanded
      ? `${note.slice(0, NOTE_COLLAPSE_LENGTH).trim()}…`
      : note;

  const accountsSpan =
    earliestAccounts && latestAccounts
      ? earliestAccounts.financialYear === latestAccounts.financialYear
        ? `FY ${latestAccounts.financialYear}`
        : `FY ${earliestAccounts.financialYear} – FY ${latestAccounts.financialYear}`
      : null;

  return (
    <section
      id="overview"
      className="scroll-mt-28 lg:scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      {/* Top notices: Custom dataset indicator & JSON note field */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-800">
            <span
              className="h-1.5 w-1.5 rounded-full bg-violet-600"
              aria-hidden="true"
            />
            Statutory Filing Summary
          </span>
          {isCustomDataset && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
              Custom / Test JSON Active
            </span>
          )}
        </div>

        {isCustomDataset && (
          <button
            type="button"
            onClick={onResetOriginal}
            className="cursor-pointer text-xs font-semibold text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900"
          >
            Reset to original filings.json
          </button>
        )}
      </div>

      {/* Company Name */}
      <h1 className="wrap-anywhere text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {company}
      </h1>

      {/* Factual metadata strip */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 sm:text-sm">
        {incorporation && (
          <span className="inline-flex items-center gap-1.5">
            <span className="font-medium text-slate-500">Incorporated:</span>
            <span className="font-semibold text-slate-800">
              {formatDate(incorporation.date)}
            </span>
            {incorporation.capitalInr !== null && (
              <span className="num-tabular text-slate-500">
                ({formatInrExact(incorporation.capitalInr)} capital)
              </span>
            )}
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
              {incorporation.filingId}
            </span>
          </span>
        )}

        {accountsSpan && (
          <span className="inline-flex items-center gap-1.5">
            <span className="font-medium text-slate-500">Accounts span:</span>
            <span className="font-semibold text-slate-800">{accountsSpan}</span>
          </span>
        )}

        <span className="inline-flex items-center gap-1.5">
          <span className="font-medium text-slate-500">Dataset records:</span>
          <span className="num-tabular font-semibold text-slate-800">
            {uniqueFilingCount} unique
          </span>
          {rawFilingCount !== uniqueFilingCount && (
            <span className="num-tabular text-slate-500">
              ({rawFilingCount} raw)
            </span>
          )}
        </span>
      </div>

      {/* Dataset note banner (verbatim from JSON "note" field) */}
      {note && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
              clipRule="evenodd"
            />
          </svg>
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-slate-700">Dataset note: </span>
            <span className="wrap-anywhere">{displayedNote}</span>
            {isLongNote && (
              <button
                type="button"
                onClick={() => setNoteExpanded((prev) => !prev)}
                className="ml-1.5 cursor-pointer font-semibold text-violet-700 hover:text-violet-900"
              >
                {noteExpanded ? 'Show less' : 'Read full note'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main two-column briefing: 1-Minute Story + Directors per available filings */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 1-Minute Story */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 lg:col-span-7">
          <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            In One Minute
          </h2>
          {storyPoints.length > 0 ? (
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {storyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600"
                    aria-hidden="true"
                  />
                  <span className="wrap-anywhere">{point}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Not enough structured records in this dataset to summarize the
              company timeline yet.
            </p>
          )}
        </div>

        {/* Right: Directors per available filings */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 lg:col-span-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Directors per Available Filings
            </h2>
            {directors.lastRecordedChangeDate && (
              <span className="text-xs font-medium text-slate-500">
                Last change: {formatDate(directors.lastRecordedChangeDate)}
              </span>
            )}
          </div>

          {directors.perAvailableFilings.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {directors.perAvailableFilings.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm font-semibold text-slate-800"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700"
                    aria-hidden="true"
                  >
                    {name.charAt(0).toUpperCase()}
                  </span>
                  <span className="wrap-anywhere">{name}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              No active director names recorded in available filings.
            </p>
          )}

          {directors.departed.length > 0 && (
            <div className="mt-3 border-t border-slate-100 pt-3">
              <p className="text-xs font-medium text-slate-500">
                Recorded exits:
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                {directors.departed.map((entry) => (
                  <li
                    key={`${entry.name}-${entry.filingId}`}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    <span className="font-medium text-slate-700">
                      {entry.name}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span>left {formatDate(entry.date)}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
                      {entry.filingId}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {directors.note}
          </p>
        </div>
      </div>
    </section>
  );
}
