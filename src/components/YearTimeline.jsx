import { useState } from 'react';
import {
  formatDate,
  formatIndianNumber,
  formatInr,
  formatInrExact,
  formatPercent,
  formatRawFilingValue,
  formatSignedInr,
  formatSignedPercent,
} from '../engine/format';

const COLLAPSED_YEAR_LIMIT = 10;

function getEventPresentation(event, displayUnit) {
  const form = (event.form ?? '').toLowerCase();

  if (form === 'incorporation') {
    const parts = [];
    if (event.capitalInr !== null) {
      parts.push(
        `Initial capital ${formatInrExact(event.capitalInr)} (${formatInr(
          event.capitalInr,
          displayUnit
        )})`
      );
    }
    if (Array.isArray(event.directors) && event.directors.length > 0) {
      parts.push(`Initial directors: ${event.directors.join(', ')}`);
    }
    return {
      badge: 'Incorporation',
      badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
      detail: parts.join(' · ') || 'Company incorporated',
    };
  }

  if (form === 'share allotment') {
    const parts = [];
    if (event.raisedInr !== null) {
      parts.push(`Raised ${formatInr(event.raisedInr, displayUnit)}`);
    }
    if (event.shares !== null) {
      parts.push(`${formatIndianNumber(event.shares)} shares allotted`);
    }
    return {
      badge: 'Equity',
      badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      detail: parts.join(' · ') || 'Share allotment recorded',
    };
  }

  if (form === 'loan registered') {
    const parts = [];
    if (event.amountInr !== null) {
      parts.push(formatInr(event.amountInr, displayUnit));
    }
    if (event.lender) {
      parts.push(`from ${event.lender}`);
    }
    return {
      badge: 'Loan Registered',
      badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
      detail:
        parts.length > 0 ? `Loan registered: ${parts.join(' ')}` : 'Loan registered',
    };
  }

  if (form === 'loan repaid') {
    const parts = [];
    if (event.amountInr !== null) {
      parts.push(formatInr(event.amountInr, displayUnit));
    }
    if (event.lender) {
      parts.push(`to ${event.lender}`);
    }
    return {
      badge: 'Loan Repaid',
      badgeClass: event.conflictNote
        ? 'border-amber-300 bg-amber-100 text-amber-900'
        : 'border-teal-200 bg-teal-50 text-teal-800',
      detail:
        parts.length > 0
          ? `Loan repayment recorded: ${parts.join(' ')}`
          : 'Loan repayment recorded',
    };
  }

  if (form === 'director joined') {
    return {
      badge: 'Board Joined',
      badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
      detail: event.name
        ? `${event.name} joined the board`
        : 'Director joined',
    };
  }

  if (form === 'director left') {
    return {
      badge: 'Board Exit',
      badgeClass: 'border-slate-300 bg-slate-100 text-slate-700',
      detail: event.name ? `${event.name} left the board` : 'Director left',
    };
  }

  return {
    badge: event.form || 'Filing',
    badgeClass: 'border-slate-200 bg-slate-100 text-slate-700',
    detail: event.name || event.lender || 'Corporate filing recorded',
  };
}

export default function YearTimeline({
  timeline,
  unassignedFilings = [],
  displayUnit,
}) {
  const [order, setOrder] = useState('asc'); // 'asc' = Founding -> Latest, 'desc' = Newest First
  const [showAllYears, setShowAllYears] = useState(false);

  const orderedTimeline =
    order === 'asc' ? timeline : [...timeline].reverse();

  const isTruncated =
    orderedTimeline.length > COLLAPSED_YEAR_LIMIT && !showAllYears;
  const visibleTimeline = isTruncated
    ? orderedTimeline.slice(0, COLLAPSED_YEAR_LIMIT)
    : orderedTimeline;

  return (
    <section
      id="timeline"
      className="scroll-mt-28 lg:scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Year-by-Year Story
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Annual financials and corporate events grouped by Indian financial
            year (April–March). Every item links back to its Filing ID.
          </p>
        </div>

        {timeline.length > 1 && (
          <div
            role="group"
            aria-label="Timeline sort order"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => setOrder('asc')}
              aria-pressed={order === 'asc'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                order === 'asc'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Oldest First
            </button>
            <button
              type="button"
              onClick={() => setOrder('desc')}
              aria-pressed={order === 'desc'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                order === 'desc'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Newest First
            </button>
          </div>
        )}
      </div>

      {/* Empty timeline */}
      {timeline.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No dated financial-year timeline entries available
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Check the unassigned records or audit table below for any raw entries.
          </p>
        </div>
      ) : (
        <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-px before:bg-slate-200 sm:before:left-4">
          {visibleTimeline.map((yearEntry) => {
            const {
              financialYear,
              accounts,
              supersededAccounts,
              annualReturns,
              events,
            } = yearEntry;

            const hasAccounts = Boolean(accounts && !accounts.isMissing);
            const hasAnomaly = Boolean(accounts?.hasScaleAnomaly);
            const hasConflictEvent = events.some((e) => Boolean(e.conflictNote));

            let dotColor = 'bg-violet-600 ring-violet-100';
            if (hasAnomaly || hasConflictEvent) {
              dotColor = 'bg-amber-500 ring-amber-100';
            } else if (!hasAccounts) {
              dotColor = 'bg-slate-400 ring-slate-100';
            }

            return (
              <li
                key={financialYear}
                className="relative pl-9 sm:pl-11"
              >
                {/* Timeline node */}
                <span
                  className={`absolute top-5 left-2.5 h-2.5 w-2.5 rounded-full ring-4 sm:left-3 ${dotColor}`}
                  aria-hidden="true"
                />

                <article
                  className={`rounded-xl border p-4 sm:p-5 ${
                    hasAnomaly || hasConflictEvent
                      ? 'border-amber-200 bg-amber-50/30'
                      : !hasAccounts
                      ? 'border-dashed border-slate-300 bg-slate-50/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Year card header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="num-tabular text-base font-bold text-slate-900">
                        FY {financialYear}
                      </h3>

                      {!hasAccounts && (
                        <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-700">
                          Accounts not in dataset
                        </span>
                      )}

                      {accounts?.isRevised && (
                        <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700">
                          Revised Accounts
                        </span>
                      )}

                      {hasAnomaly && (
                        <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                          Scale Anomaly — Verify
                        </span>
                      )}

                      {hasConflictEvent && (
                        <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                          Date Conflict
                        </span>
                      )}
                    </div>

                    {hasAccounts && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        {accounts.filedDate && (
                          <span>Filed {formatDate(accounts.filedDate)}</span>
                        )}
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-700">
                          {accounts.filingId}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Financial summary row for this FY */}
                  {hasAccounts ? (
                    <div className="mt-3.5 grid grid-cols-2 gap-3 rounded-lg border border-slate-100 bg-slate-50/80 p-3 sm:grid-cols-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Revenue
                        </p>
                        <p className="num-tabular mt-0.5 text-sm font-bold text-slate-900">
                          {formatInr(accounts.revenueInr, displayUnit)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Profit / Loss
                        </p>
                        <p
                          className={`num-tabular mt-0.5 text-sm font-bold ${
                            accounts.profitInr === null
                              ? 'text-slate-700'
                              : accounts.profitInr < 0
                              ? 'text-rose-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {formatInr(accounts.profitInr, displayUnit)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Net Margin
                        </p>
                        <p className="num-tabular mt-0.5 text-sm font-semibold text-slate-800">
                          {formatPercent(accounts.profitMarginPct)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Revenue YoY
                        </p>
                        {accounts.yoyRevenuePct !== null ? (
                          <p
                            className={`num-tabular mt-0.5 text-sm font-semibold ${
                              accounts.yoyRevenuePct >= 0
                                ? 'text-emerald-700'
                                : 'text-rose-700'
                            }`}
                          >
                            {formatSignedPercent(accounts.yoyRevenuePct)}
                          </p>
                        ) : (
                          <p
                            className="mt-0.5 text-xs font-medium text-slate-500"
                            title={accounts.yoySuppressedReason ?? undefined}
                          >
                            {accounts.priorYearHasAnomaly
                              ? 'Omitted (prior flagged)'
                              : '—'}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2.5 text-xs text-slate-600">
                      No Accounts entry is present in this dataset for FY{' '}
                      {financialYear}.
                    </p>
                  )}

                  {/* Inline scale anomaly note (keeps as-filed figure unchanged) */}
                  {hasAnomaly && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                      <span className="font-semibold">
                        As-filed figure flagged ({accounts.filingId}):
                      </span>{' '}
                      Reported as {accounts.rawRevenue} {accounts.rawUnit}{' '}
                      revenue and {accounts.rawProfit} {accounts.rawUnit}{' '}
                      profit — sharply lower than surrounding years while margin
                      stayed consistent (
                      {formatPercent(accounts.profitMarginPct)}). Verify the
                      original filing rather than assuming a different unit.
                    </div>
                  )}

                  {/* Superseded Accounts (e.g., S1166 superseded by S1171) */}
                  {supersededAccounts.length > 0 && (
                    <div className="mt-3 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-2 text-xs text-slate-700">
                      {supersededAccounts.map((older) => (
                        <div
                          key={older.recordKey}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <p>
                            <span className="font-semibold text-violet-900">
                              Earlier filing superseded:
                            </span>{' '}
                            <span className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-700">
                              {older.id}
                            </span>{' '}
                            ({formatDate(older.isoDate, older.rawFiled)})
                            reported{' '}
                            <span className="num-tabular font-semibold">
                              {formatInr(older.revenueInr, displayUnit)}
                            </span>{' '}
                            revenue and{' '}
                            <span className="num-tabular font-semibold">
                              {formatInr(older.profitInr, displayUnit)}
                            </span>{' '}
                            profit.
                          </p>
                          {accounts?.revision && (
                            <span className="num-tabular text-xs font-semibold text-violet-800">
                              Delta:{' '}
                              {formatSignedInr(
                                accounts.revision.revenueDeltaInr,
                                displayUnit
                              )}{' '}
                              rev /{' '}
                              {formatSignedInr(
                                accounts.revision.profitDeltaInr,
                                displayUnit
                              )}{' '}
                              profit
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Annual Return + Corporate Events */}
                  {(annualReturns.length > 0 || events.length > 0) && (
                    <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3">
                      {events.map((event) => {
                        const pres = getEventPresentation(event, displayUnit);
                        return (
                          <div key={event.recordKey} className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${pres.badgeClass}`}
                                >
                                  {pres.badge}
                                </span>
                                <span className="wrap-anywhere font-medium text-slate-800">
                                  {pres.detail}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 text-slate-500">
                                <span>
                                  {formatDate(event.isoDate, event.rawFiled)}
                                </span>
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
                                  {event.id}
                                </span>
                              </div>
                            </div>

                            {event.conflictNote && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                                <span className="font-semibold">
                                  Verify timeline:
                                </span>{' '}
                                {event.conflictNote}
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {annualReturns.map((ar) => (
                        <div
                          key={ar.recordKey}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700">
                              Annual Return
                            </span>
                            <span className="num-tabular text-slate-700">
                              {ar.shareholders !== null
                                ? `${formatIndianNumber(ar.shareholders)} ${
                                    ar.shareholders === 1
                                      ? 'shareholder'
                                      : 'shareholders'
                                  } recorded`
                                : 'Annual return recorded'}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 text-slate-500">
                            <span>{formatDate(ar.isoDate, ar.rawFiled)}</span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
                              {ar.id}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      )}

      {/* Expand/collapse button for very long timelines (e.g., 25-year stress test) */}
      {orderedTimeline.length > COLLAPSED_YEAR_LIMIT && (
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setShowAllYears((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {showAllYears
              ? `Show first ${COLLAPSED_YEAR_LIMIT} years only`
              : `Show all ${orderedTimeline.length} financial years`}
          </button>
        </div>
      )}

      {/* Unassigned / undated filings (so malformed dates or missing FYs are never silently dropped) */}
      {unassignedFilings.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <h3 className="text-xs font-bold tracking-wider text-amber-900 uppercase">
            Unassigned Filings ({unassignedFilings.length})
          </h3>
          <p className="mt-1 text-xs text-amber-900/90">
            These records could not be placed into a financial year because
            their financial year or filing date is missing or invalid. Original
            values are preserved below:
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            {unassignedFilings.map((record) => (
              <li
                key={record.recordKey}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200/70 bg-white px-3 py-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                    {record.id}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {record.form}
                  </span>
                  <span className="text-slate-600">
                    {formatRawFilingValue(record)}
                  </span>
                </div>
                <span className="text-slate-500">
                  Raw date: {record.rawFiled ?? 'missing'} · Raw FY:{' '}
                  {record.rawFinancialYear ?? 'missing'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
