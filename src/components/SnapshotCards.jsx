import {
  formatIndianNumber,
  formatInr,
  formatPercent,
  formatSignedPercent,
} from '../engine/format';

function getLoanStatusLabel(status) {
  switch (status) {
    case 'date_conflict':
      return {
        text: 'Date conflict — verify',
        className: 'border-amber-200 bg-amber-50 text-amber-800',
      };
    case 'repaid_per_filings':
      return {
        text: 'Repaid per filings',
        className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      };
    case 'repayment_only_in_dataset':
      return {
        text: 'Repayment only in dataset',
        className: 'border-slate-200 bg-slate-100 text-slate-700',
      };
    case 'no_repayment_in_dataset':
    default:
      return {
        text: 'No repayment in dataset',
        className: 'border-slate-200 bg-slate-100 text-slate-700',
      };
  }
}

function getProfitTransitionLabel(transition) {
  if (transition === 'loss_to_profit') return 'Turned profitable vs prior FY';
  if (transition === 'profit_to_loss') return 'Swung to loss vs prior FY';
  if (transition === 'continued_loss') return 'Loss in consecutive FYs';
  return null;
}

export default function SnapshotCards({ summary, displayUnit }) {
  const { latestAccounts, capital, loans, issueCounts } = summary;

  const totalLoanAmountInr = loans.loanSummaries.reduce(
    (sum, item) => sum + (item.amountInr ?? 0),
    0
  );

  const profitTransitionText = latestAccounts
    ? getProfitTransitionLabel(latestAccounts.profitTransition)
    : null;

  return (
    <section aria-label="Key financial snapshots">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Card 1: Latest Revenue */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Latest Revenue
              </p>
              {latestAccounts && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-600">
                  {latestAccounts.filingId}
                </span>
              )}
            </div>

            <p className="num-tabular mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {latestAccounts
                ? formatInr(latestAccounts.revenueInr, displayUnit)
                : '—'}
            </p>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {latestAccounts ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600">
                  <span>FY {latestAccounts.financialYear}</span>
                  {latestAccounts.isRevised && (
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700">
                      Revised
                    </span>
                  )}
                </div>

                {latestAccounts.priorYearHasAnomaly ? (
                  <p
                    className="font-medium text-amber-700"
                    title={latestAccounts.yoySuppressedReason ?? undefined}
                  >
                    YoY % omitted (prior FY flagged)
                  </p>
                ) : latestAccounts.yoyRevenuePct !== null ? (
                  <p
                    className={`num-tabular font-semibold ${
                      latestAccounts.yoyRevenuePct >= 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {formatSignedPercent(latestAccounts.yoyRevenuePct)} vs prior FY
                  </p>
                ) : latestAccounts.yoySuppressedReason ? (
                  <p className="text-slate-500">
                    YoY unavailable (prior FY not in dataset)
                  </p>
                ) : (
                  <p className="text-slate-500">Earliest available FY</p>
                )}
              </>
            ) : (
              <p className="text-slate-500">No Accounts records in dataset</p>
            )}
          </div>
        </article>

        {/* Card 2: Latest Profit & Margin */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Latest Profit &amp; Margin
              </p>
              {latestAccounts && latestAccounts.profitMarginPct !== null && (
                <span className="num-tabular shrink-0 whitespace-nowrap whitespace-nowrap rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                  {formatPercent(latestAccounts.profitMarginPct)} margin
                </span>
              )}
            </div>

            <p
              className={`num-tabular mt-2 text-2xl font-bold tracking-tight ${
                !latestAccounts || latestAccounts.profitInr === null
                  ? 'text-slate-900'
                  : latestAccounts.profitInr > 0
                  ? 'text-emerald-700'
                  : latestAccounts.profitInr < 0
                  ? 'text-rose-700'
                  : 'text-slate-900'
              }`}
            >
              {latestAccounts
                ? formatInr(latestAccounts.profitInr, displayUnit)
                : '—'}
            </p>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {latestAccounts ? (
              <>
                <p className="text-slate-600">
                  FY {latestAccounts.financialYear} (as filed)
                </p>

                {latestAccounts.priorYearHasAnomaly ? (
                  <p
                    className="font-medium text-amber-700"
                    title={latestAccounts.yoySuppressedReason ?? undefined}
                  >
                    YoY % omitted (prior FY flagged)
                  </p>
                ) : profitTransitionText ? (
                  <p className="font-medium text-slate-700">
                    {profitTransitionText}
                  </p>
                ) : latestAccounts.yoyProfitPct !== null ? (
                  <p
                    className={`num-tabular font-semibold ${
                      latestAccounts.yoyProfitPct >= 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {formatSignedPercent(latestAccounts.yoyProfitPct)} vs prior FY
                  </p>
                ) : (
                  <p className="text-slate-500">
                    Net margin:{' '}
                    <span className="num-tabular font-medium text-slate-700">
                      {formatPercent(latestAccounts.profitMarginPct)}
                    </span>
                  </p>
                )}
              </>
            ) : (
              <p className="text-slate-500">No profit data in dataset</p>
            )}
          </div>
        </article>

        {/* Card 3: Capital & Debt Records */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Capital &amp; Loans
              </p>
              {loans.hasDateConflict && (
                <a
                  href="#data-issues"
                  className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                >
                  Conflict
                </a>
              )}
            </div>

            <div className="mt-2.5 space-y-1.5 text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-500">Equity raised</span>
                <span className="num-tabular font-bold text-slate-900">
                  {capital.totalEquityRaisedInr > 0
                    ? formatInr(capital.totalEquityRaisedInr, displayUnit)
                    : '—'}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-500">Loans recorded</span>
                <span className="num-tabular font-bold text-slate-900">
                  {loans.loanSummaries.length > 0 && totalLoanAmountInr > 0
                    ? formatInr(totalLoanAmountInr, displayUnit)
                    : loans.loanSummaries.length > 0
                    ? `${loans.loanSummaries.length} record(s)`
                    : 'None in dataset'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {capital.totalSharesAllotted > 0 && (
              <p className="num-tabular text-slate-600">
                {formatIndianNumber(capital.totalSharesAllotted)} shares allotted
                {capital.initialCapitalInr !== null
                  ? ` · Initial cap ${formatInr(
                      capital.initialCapitalInr,
                      displayUnit
                    )}`
                  : ''}
              </p>
            )}

            {loans.loanSummaries.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {loans.loanSummaries.slice(0, 2).map((loan, idx) => {
                  const badge = getLoanStatusLabel(loan.status);
                  return (
                    <span
                      key={`${loan.lender}-${idx}`}
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${badge.className}`}
                    >
                      {badge.text}
                    </span>
                  );
                })}
                {loans.loanSummaries.length > 2 && (
                  <span className="text-xs text-slate-500">
                    +{loans.loanSummaries.length - 2} more
                  </span>
                )}
              </div>
            ) : (
              <p className="text-slate-500">
                {capital.initialCapitalInr !== null
                  ? `Initial capital: ${formatInr(
                      capital.initialCapitalInr,
                      displayUnit
                    )}`
                  : 'No loan entries in this dataset'}
              </p>
            )}
          </div>
        </article>

        {/* Card 4: Data Findings (Exact Counts — No Arbitrary Score) */}
        <article
          className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs ${
            issueCounts.verify > 0
              ? 'border-amber-200 bg-amber-50/40'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                Data Findings
              </p>
              <a
                href="#data-issues"
                className="text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                Inspect →
              </a>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <p className="num-tabular text-2xl font-bold tracking-tight text-slate-900">
                {issueCounts.total}
              </p>
              <span className="text-xs font-medium text-slate-600">
                {issueCounts.total === 1 ? 'item flagged' : 'items flagged'}
              </span>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-200/70 pt-3">
            {issueCounts.total > 0 ? (
              <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
                <span className="num-tabular rounded-full border border-amber-200 bg-amber-100/80 px-2 py-0.5 text-amber-900">
                  {issueCounts.verify} verify
                </span>
                <span className="num-tabular rounded-full border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
                  {issueCounts.gaps} {issueCounts.gaps === 1 ? 'gap' : 'gaps'}
                </span>
                <span className="num-tabular rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-violet-800">
                  {issueCounts.cleaned} cleaned
                </span>
              </div>
            ) : (
              <p className="text-xs font-medium text-emerald-700">
                No anomalies, gaps, or cleanups flagged.
              </p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
