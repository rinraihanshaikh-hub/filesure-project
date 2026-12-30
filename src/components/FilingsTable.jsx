import { Fragment, useMemo, useState } from 'react';
import {
  formatDate,
  formatIndianNumber,
  formatInr,
  formatRawFilingValue,
} from '../engine/format';

const INITIAL_VISIBLE_ROWS = 25;

function formatNormalizedValue(record, displayUnit) {
  const form = (record.form ?? '').toLowerCase();

  if (form === 'accounts') {
    const rev = formatInr(record.revenueInr, displayUnit);
    const prof = formatInr(record.profitInr, displayUnit);
    return `Rev: ${rev} · Profit: ${prof}`;
  }

  if (form === 'incorporation') {
    const parts = [];
    if (record.capitalInr !== null) {
      parts.push(`Capital: ${formatInr(record.capitalInr, displayUnit)}`);
    }
    if (Array.isArray(record.directors) && record.directors.length > 0) {
      parts.push(`${record.directors.length} initial directors`);
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'share allotment') {
    const parts = [];
    if (record.raisedInr !== null) {
      parts.push(`Raised: ${formatInr(record.raisedInr, displayUnit)}`);
    }
    if (record.shares !== null) {
      parts.push(`${formatIndianNumber(record.shares)} shares`);
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'loan registered' || form === 'loan repaid') {
    const parts = [];
    if (record.lender) parts.push(record.lender);
    if (record.amountInr !== null) {
      parts.push(formatInr(record.amountInr, displayUnit));
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'annual return') {
    if (record.shareholders !== null) {
      const label = record.shareholders === 1 ? 'shareholder' : 'shareholders';
      return `${formatIndianNumber(record.shareholders)} ${label}`;
    }
    return '—';
  }

  if (form === 'director joined' || form === 'director left') {
    return record.name ?? '—';
  }

  return '—';
}

function getRowBadges(record, anomalyRecordKeys, loanConflictNotes) {
  const badges = [];

  if (anomalyRecordKeys.has(record.recordKey)) {
    badges.push({
      label: 'Scale anomaly',
      tone: 'amber',
    });
  }

  if (loanConflictNotes?.has(record.recordKey)) {
    badges.push({
      label: 'Date conflict',
      tone: 'amber',
    });
  }

  if (record.hasIdConflict) {
    badges.push({
      label: 'ID conflict',
      tone: 'amber',
    });
  }

  if (!record.dateValid) {
    badges.push({
      label: 'Invalid date',
      tone: 'amber',
    });
  }

  if (record.financialYearStatus === 'invalid') {
    badges.push({
      label: 'Invalid FY',
      tone: 'amber',
    });
  }

  if (!record.unitValid) {
    badges.push({
      label: 'Unknown unit',
      tone: 'amber',
    });
  }

  if (record.isSuperseded) {
    badges.push({
      label: `Superseded by ${record.supersededBy}`,
      tone: 'slate',
    });
  } else if (record.supersedes) {
    badges.push({
      label: `Revised (${record.supersedes})`,
      tone: 'violet',
    });
  }

  if (record.mergedDuplicates && record.mergedDuplicates.length > 0) {
    badges.push({
      label: `Merged ${record.mergedDuplicates.length} dup`,
      tone: 'violet',
    });
  }

  if (
    record.dateValid &&
    record.dateFormat !== 'YYYY-MM-DD' &&
    (!record.mergedDuplicates || record.mergedDuplicates.length === 0)
  ) {
    badges.push({
      label: `Date ${record.dateFormat}`,
      tone: 'slate',
    });
  }

  return badges;
}

const BADGE_STYLES = {
  amber: 'border-amber-200 bg-amber-100 text-amber-900',
  violet: 'border-violet-200 bg-violet-50 text-violet-800',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
};

export default function FilingsTable({
  filings = [],
  rawFilingCount,
  financialSeries = [],
  loans,
  displayUnit,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);
  const [expandedJsonKey, setExpandedJsonKey] = useState(null);

  const anomalyRecordKeys = useMemo(
    () =>
      new Set(
        financialSeries
          .filter((row) => row.hasScaleAnomaly && row.recordKey)
          .map((row) => row.recordKey)
      ),
    [financialSeries]
  );

  const loanConflictNotes = loans?.filingConflictNotes ?? null;

  const enrichedRows = useMemo(
    () =>
      filings.map((record) => {
        const badges = getRowBadges(
          record,
          anomalyRecordKeys,
          loanConflictNotes
        );
        return {
          record,
          badges,
          isFlagged: badges.length > 0,
          isAccounts: (record.form ?? '').toLowerCase() === 'accounts',
          rawSummary: formatRawFilingValue(record),
          normalizedSummary: formatNormalizedValue(record, displayUnit),
        };
      }),
    [filings, anomalyRecordKeys, loanConflictNotes, displayUnit]
  );

  const counts = useMemo(() => {
    let accounts = 0;
    let other = 0;
    let flagged = 0;

    for (const row of enrichedRows) {
      if (row.isAccounts) accounts += 1;
      else other += 1;
      if (row.isFlagged) flagged += 1;
    }

    return {
      all: enrichedRows.length,
      accounts,
      other,
      flagged,
    };
  }, [enrichedRows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return enrichedRows.filter((row) => {
      if (activeFilter === 'accounts' && !row.isAccounts) return false;
      if (activeFilter === 'other' && row.isAccounts) return false;
      if (activeFilter === 'flagged' && !row.isFlagged) return false;

      if (!q) return true;

      const { record, rawSummary } = row;
      const haystack = [
        record.id,
        record.form,
        record.financialYear,
        record.derivedFinancialYear,
        record.rawFinancialYear,
        record.isoDate,
        record.rawFiled,
        record.lender,
        record.name,
        record.note,
        Array.isArray(record.directors) ? record.directors.join(' ') : '',
        rawSummary,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [enrichedRows, activeFilter, searchQuery]);

  const isTruncated =
    filteredRows.length > INITIAL_VISIBLE_ROWS && !showAllRows;
  const visibleRows = isTruncated
    ? filteredRows.slice(0, INITIAL_VISIBLE_ROWS)
    : filteredRows;

  const filterTabs = [
    { id: 'all', label: 'All filings', count: counts.all },
    { id: 'accounts', label: 'Accounts', count: counts.accounts },
    { id: 'other', label: 'Events & Returns', count: counts.other },
    { id: 'flagged', label: 'Flagged', count: counts.flagged },
  ];

  const toggleJsonRow = (recordKey) => {
    setExpandedJsonKey((prev) => (prev === recordKey ? null : recordKey));
  };

  return (
    <section
      id="filings-table"
      className="scroll-mt-28 lg:scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            All Filings — Source Audit Trail
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Original values from the JSON alongside normalized figures (
            {displayUnit === 'crores' ? '₹ Crores' : '₹ Lakhs'}). Click{' '}
            <span className="font-semibold text-slate-700">JSON</span> on any
            row to inspect the raw record.
          </p>
        </div>

        <div className="num-tabular rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
          {filings.length} unique
          {rawFilingCount && rawFilingCount !== filings.length
            ? ` (${rawFilingCount} raw)`
            : ''}
        </div>
      </div>

      {/* Filter pills + search */}
      {filings.length > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter filings table"
            className="flex flex-wrap gap-1.5"
          >
            {filterTabs.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setShowAllRows(false);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`num-tabular rounded-full px-1.5 py-0.5 text-xs ${
                      selected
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

          <div className="relative w-full sm:w-64">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAllRows(false);
              }}
              placeholder="Search ID, form, FY, name..."
              aria-label="Search filings"
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none"
            />
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}

      {/* Empty states */}
      {filings.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-xs text-slate-500">
          No filings present in this dataset.
        </div>
      ) : visibleRows.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          No filings match your current filter or search query.
        </div>
      ) : (
        <>
          {/* Mobile View: Clean stacked cards (< md) */}
          <div className="mt-4 space-y-3 md:hidden">
            {visibleRows.map(
              ({ record, badges, rawSummary, normalizedSummary }) => {
                const isExpanded = expandedJsonKey === record.recordKey;
                return (
                  <article
                    key={record.recordKey}
                    className={`rounded-xl border p-3.5 text-xs ${
                      record.isSuperseded
                        ? 'border-slate-200 bg-slate-50/70 opacity-90'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
                          {record.id}
                        </span>
                        <span className="font-bold text-slate-900">
                          {record.form}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleJsonRow(record.recordKey)}
                        className="cursor-pointer rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        {isExpanded ? 'Hide JSON' : 'JSON'}
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>
                        Filed:{' '}
                        <strong className="font-medium text-slate-700">
                          {formatDate(record.isoDate, record.rawFiled)}
                        </strong>
                      </span>
                      <span>
                        FY:{' '}
                        <strong className="num-tabular font-medium text-slate-700">
                          {record.financialYear
                            ? `FY ${record.financialYear}`
                            : record.derivedFinancialYear
                            ? `FY ${record.derivedFinancialYear} (event)`
                            : '—'}
                        </strong>
                      </span>
                    </div>

                    <div className="mt-2.5 space-y-1.5 rounded-lg bg-slate-50 p-2.5">
                      <div>
                        <span className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                          As filed (raw)
                        </span>
                        <p className="num-tabular wrap-anywhere text-slate-700">
                          {rawSummary}
                        </p>
                      </div>
                      <div className="border-t border-slate-200/70 pt-1.5">
                        <span className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                          Normalized
                        </span>
                        <p className="num-tabular wrap-anywhere font-semibold text-slate-900">
                          {normalizedSummary}
                        </p>
                      </div>
                    </div>

                    {badges.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {badges.map((badge, idx) => (
                          <span
                            key={`${record.recordKey}-b-${idx}`}
                            className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${
                              BADGE_STYLES[badge.tone]
                            }`}
                          >
                            {badge.label}
                          </span>
                        ))}
                      </div>
                    )}

                    {isExpanded && (
                      <pre className="mt-2.5 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100">
                        {JSON.stringify(record.raw, null, 2)}
                      </pre>
                    )}
                  </article>
                );
              }
            )}
          </div>

          {/* Desktop View: Audit Table (md+) */}
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="px-3.5 py-2.5">Filing ID</th>
                  <th className="px-3.5 py-2.5">Form</th>
                  <th className="px-3.5 py-2.5">Filed Date</th>
                  <th className="px-3.5 py-2.5">FY</th>
                  <th className="px-3.5 py-2.5">Original (As Filed)</th>
                  <th className="px-3.5 py-2.5">
                    Normalized (
                    {displayUnit === 'crores' ? '₹ Cr' : '₹ Lakhs'})
                  </th>
                  <th className="px-3.5 py-2.5">Flags / Status</th>
                  <th className="px-3.5 py-2.5 text-right">Raw</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleRows.map(
                  ({ record, badges, rawSummary, normalizedSummary }) => {
                    const isExpanded = expandedJsonKey === record.recordKey;
                    return (
                      <Fragment key={record.recordKey}>
                        <tr
                          className={
                            record.isSuperseded
                              ? 'bg-slate-50/70 text-slate-500'
                              : badges.some((b) => b.tone === 'amber')
                              ? 'bg-amber-50/40 hover:bg-amber-50/70'
                              : 'hover:bg-slate-50/70'
                          }
                        >
                          <td className="px-3.5 py-2.5 align-top">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
                              {record.id}
                            </span>
                          </td>

                          <td className="px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {record.form}
                          </td>

                          <td className="num-tabular px-3.5 py-2.5 align-top whitespace-nowrap text-slate-700">
                            <div>
                              {formatDate(record.isoDate, record.rawFiled)}
                            </div>
                            {record.mergedDuplicates?.length > 0 && (
                              <div className="text-xs text-slate-400">
                                raw: {record.mergedDuplicates[0].rawFiled}
                              </div>
                            )}
                          </td>

                          <td className="num-tabular px-3.5 py-2.5 align-top whitespace-nowrap text-slate-700">
                            {record.financialYear ? (
                              record.financialYear
                            ) : record.derivedFinancialYear ? (
                              <span
                                className="text-slate-500"
                                title="Derived from event filing date (Apr–Mar)"
                              >
                                {record.derivedFinancialYear}*
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>

                          <td className="num-tabular wrap-anywhere max-w-sm px-3.5 py-2.5 align-top text-slate-600">
                            {rawSummary}
                          </td>

                          <td className="num-tabular wrap-anywhere max-w-sm px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {normalizedSummary}
                          </td>

                          <td className="px-3.5 py-2.5 align-top">
                            {badges.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {badges.map((badge, idx) => (
                                  <span
                                    key={`${record.recordKey}-tb-${idx}`}
                                    className={`rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${
                                      BADGE_STYLES[badge.tone]
                                    }`}
                                  >
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </td>

                          <td className="px-3.5 py-2.5 text-right align-top">
                            <button
                              type="button"
                              onClick={() => toggleJsonRow(record.recordKey)}
                              className="cursor-pointer rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            >
                              {isExpanded ? 'Hide' : 'JSON'}
                            </button>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr className="bg-slate-900/5">
                            <td colSpan={8} className="px-4 py-3">
                              <div className="flex items-center justify-between pb-1.5 text-xs font-semibold text-slate-600">
                                <span>
                                  Original untouched JSON object ({record.id})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setExpandedJsonKey(null)}
                                  className="cursor-pointer text-violet-700 hover:text-violet-900"
                                >
                                  Close
                                </button>
                              </div>
                              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100">
                                {JSON.stringify(record.raw, null, 2)}
                              </pre>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>

          {/* Expand button for large datasets */}
          {filteredRows.length > INITIAL_VISIBLE_ROWS && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {showAllRows
                  ? `Show first ${INITIAL_VISIBLE_ROWS} filings only`
                  : `Show all ${filteredRows.length} matching filings`}
              </button>
            </div>
          )}

          <p className="mt-3 text-xs text-slate-400">
            * For event filings where <code className="font-mono">financial_year</code> is{' '}
            <code className="font-mono">null</code>, the FY shown is mapped from the filing
            date (April–March) solely for timeline placement.
          </p>
        </>
      )}
    </section>
  );
}
