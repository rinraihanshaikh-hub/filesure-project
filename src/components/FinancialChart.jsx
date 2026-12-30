import { useState } from 'react';
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  formatDate,
  formatInr,
  formatPercent,
  formatSignedInr,
  formatSignedPercent,
  toDisplayUnitValue,
} from '../engine/format';

function CustomTooltip({ active, payload, displayUnit }) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  if (row.isMissing) {
    return (
      <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-lg">
        <p className="font-bold text-slate-900">FY {row.financialYear}</p>
        <p className="mt-1.5 text-slate-600">
          Accounts are not present in this dataset for this financial year.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <span className="font-bold text-slate-900">FY {row.financialYear}</span>
        <div className="flex items-center gap-1.5">
          {row.isRevised && (
            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700">
              Revised
            </span>
          )}
          {row.hasScaleAnomaly && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
              Verify
            </span>
          )}
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
            {row.filingId}
          </span>
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Revenue</span>
          <span className="num-tabular font-bold text-slate-900">
            {formatInr(row.revenueInr, displayUnit)}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Profit / Loss</span>
          <span
            className={`num-tabular font-bold ${
              row.profitInr !== null && row.profitInr < 0
                ? 'text-rose-700'
                : 'text-emerald-700'
            }`}
          >
            {formatInr(row.profitInr, displayUnit)}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Profit margin</span>
          <span className="num-tabular font-semibold text-slate-700">
            {formatPercent(row.profitMarginPct)}
          </span>
        </div>

        {row.yoyRevenuePct !== null && (
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-slate-500">Revenue YoY</span>
            <span
              className={`num-tabular font-semibold ${
                row.yoyRevenuePct >= 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {formatSignedPercent(row.yoyRevenuePct)}
            </span>
          </div>
        )}
      </div>

      {row.yoySuppressedReason && (
        <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-snug text-slate-500">
          {row.yoySuppressedReason}
        </p>
      )}

      {row.isRevised && row.revision && (
        <p className="mt-2 rounded-lg bg-violet-50 px-2 py-1.5 text-xs leading-snug text-violet-900">
          Updates {row.revision.originalId}: revenue{' '}
          <span className="num-tabular font-semibold">
            {formatSignedInr(row.revision.revenueDeltaInr, displayUnit)}
          </span>
          , profit{' '}
          <span className="num-tabular font-semibold">
            {formatSignedInr(row.revision.profitDeltaInr, displayUnit)}
          </span>
          .
        </p>
      )}

      {row.hasScaleAnomaly && (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 text-xs leading-snug text-amber-900">
          Flagged: sharp single-year drop vs surrounding years. Shown strictly
          as filed ({row.rawRevenue} {row.rawUnit}); verify original filing.
        </p>
      )}

      {row.filedDate && (
        <p className="mt-2 text-xs text-slate-400">
          Filed on {formatDate(row.filedDate)} · Original unit:{' '}
          {row.rawUnit ?? '—'}
        </p>
      )}
    </div>
  );
}

function renderProfitDot(props) {
  const { cx, cy, payload, index } = props;
  if (
    cx === undefined ||
    cy === undefined ||
    !payload ||
    payload.isMissing ||
    payload.profitValue === null
  ) {
    return null;
  }

  let fill = '#059669'; // emerald for profit
  if (payload.hasScaleAnomaly) {
    fill = '#d97706'; // amber for flagged anomaly
  } else if (payload.profitInr < 0) {
    fill = '#e11d48'; // rose for loss
  }

  return (
    <circle
      key={`profit-dot-${index}`}
      cx={cx}
      cy={cy}
      r={4.5}
      fill={fill}
      stroke="#ffffff"
      strokeWidth={1.8}
    />
  );
}

export default function FinancialChart({ financialSeries, displayUnit }) {
  const [viewMode, setViewMode] = useState('chart');

  const unitShort = displayUnit === 'crores' ? 'Cr' : 'L';
  const unitLabel = displayUnit === 'crores' ? '₹ Crores' : '₹ Lakhs';

  const chartData = financialSeries.map((row) => ({
    ...row,
    revenueValue: row.isMissing
      ? null
      : toDisplayUnitValue(row.revenueInr, displayUnit),
    profitValue: row.isMissing
      ? null
      : toDisplayUnitValue(row.profitInr, displayUnit),
  }));

  const missingYears = financialSeries
    .filter((r) => r.isMissing)
    .map((r) => r.financialYear);

  const flaggedYears = financialSeries.filter((r) => r.hasScaleAnomaly);

  // Give dense multi-decade datasets enough horizontal room to stay readable
  const needsWideCanvas = chartData.length > 5;
  const minChartWidth = needsWideCanvas ? chartData.length * 64 : undefined;

  return (
    <section
      id="trends"
      className="scroll-mt-28 lg:scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Revenue &amp; Profit Trend
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            All reported figures normalized to{' '}
            <span className="font-semibold text-slate-700">{unitLabel}</span>.
            Missing years remain blank; flagged figures stay strictly as filed.
          </p>
        </div>

        {financialSeries.length > 0 && (
          <div
            role="group"
            aria-label="Trend display mode"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('chart')}
              aria-pressed={viewMode === 'chart'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                viewMode === 'chart'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Chart
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Year Table
            </button>
          </div>
        )}
      </div>

      {/* Empty state if dataset has no Accounts records */}
      {financialSeries.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No Accounts filings available to chart
          </p>
          <p className="mt-1 text-xs text-slate-500">
            This dataset does not contain valid financial-year Accounts records.
          </p>
        </div>
      ) : viewMode === 'chart' ? (
        <>
          {/* Custom legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-xs bg-violet-600"
                aria-hidden="true"
              />
              Revenue ({unitShort})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              Profit ({unitShort})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-rose-600"
                aria-hidden="true"
              />
              Loss ({unitShort})
            </span>
            {flaggedYears.length > 0 && (
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
                <span
                  className="h-3 w-3 rounded-xs bg-amber-500"
                  aria-hidden="true"
                />
                Flagged as-filed anomaly
              </span>
            )}
          </div>

          {/* Responsive Chart Container */}
          <div className="mt-4 overflow-x-auto pb-2">
            <div
              className="h-72 w-full sm:h-80 lg:h-96"
              style={minChartWidth ? { minWidth: `${minChartWidth}px` } : undefined}
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{ top: 12, right: 12, left: 0, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="financialYear"
                    tick={{ fill: '#475569', fontSize: 14 }}
                    tickLine={false}
                    axisLine={{ stroke: '#cbd5e1' }}
                    interval={0}
                    angle={chartData.length > 9 ? -35 : 0}
                    textAnchor={chartData.length > 9 ? 'end' : 'middle'}
                    height={chartData.length > 9 ? 54 : 32}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 14 }}
                    tickLine={false}
                    axisLine={false}
                    width={58}
                    tickFormatter={(val) => `${val}${unitShort}`}
                  />
                  <ReferenceLine
                    y={0}
                    stroke="#94a3b8"
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                  />
                  <Tooltip
                    content={<CustomTooltip displayUnit={displayUnit} />}
                    cursor={{ fill: '#f1f5f9', opacity: 0.7 }}
                  />
                  <Bar
                    dataKey="revenueValue"
                    name={`Revenue (${unitShort})`}
                    radius={[5, 5, 0, 0]}
                    maxBarSize={56}
                    minPointSize={4}
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={`rev-bar-${entry.financialYear}`}
                        fill={entry.hasScaleAnomaly ? '#d97706' : '#7c3aed'}
                      />
                    ))}
                  </Bar>
                  <Line
                    type="monotone"
                    dataKey="profitValue"
                    name={`Profit / Loss (${unitShort})`}
                    stroke="#0f766e"
                    strokeWidth={2.2}
                    connectNulls={false}
                    dot={renderProfitDot}
                    activeDot={{ r: 6, strokeWidth: 2, stroke: '#ffffff' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      ) : (
        /* Year Table View */
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-3.5 py-2.5">Financial Year</th>
                <th className="px-3.5 py-2.5">Filing ID</th>
                <th className="px-3.5 py-2.5 text-right">
                  Revenue ({unitShort})
                </th>
                <th className="px-3.5 py-2.5 text-right">
                  Profit / Loss ({unitShort})
                </th>
                <th className="px-3.5 py-2.5 text-right">Margin</th>
                <th className="px-3.5 py-2.5 text-right">Rev YoY</th>
                <th className="px-3.5 py-2.5">Status / Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {financialSeries.map((row) => (
                <tr
                  key={row.financialYear}
                  className={
                    row.isMissing
                      ? 'bg-slate-50/70 text-slate-500'
                      : row.hasScaleAnomaly
                      ? 'bg-amber-50/60'
                      : 'hover:bg-slate-50/70'
                  }
                >
                  <td className="num-tabular px-3.5 py-2.5 font-semibold text-slate-900">
                    FY {row.financialYear}
                  </td>
                  <td className="px-3.5 py-2.5">
                    {row.filingId ? (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                        {row.filingId}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right font-semibold text-slate-900">
                    {row.isMissing
                      ? 'Not in dataset'
                      : formatInr(row.revenueInr, displayUnit)}
                  </td>
                  <td
                    className={`num-tabular px-3.5 py-2.5 text-right font-semibold ${
                      row.isMissing || row.profitInr === null
                        ? 'text-slate-500'
                        : row.profitInr < 0
                        ? 'text-rose-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {row.isMissing ? '—' : formatInr(row.profitInr, displayUnit)}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right text-slate-700">
                    {row.isMissing ? '—' : formatPercent(row.profitMarginPct)}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right">
                    {row.yoyRevenuePct !== null ? (
                      <span
                        className={`font-semibold ${
                          row.yoyRevenuePct >= 0
                            ? 'text-emerald-700'
                            : 'text-rose-700'
                        }`}
                      >
                        {formatSignedPercent(row.yoyRevenuePct)}
                      </span>
                    ) : (
                      <span
                        className="text-slate-400"
                        title={row.yoySuppressedReason ?? undefined}
                      >
                        —
                      </span>
                    )}
                  </td>
                  <td className="px-3.5 py-2.5 text-xs">
                    {row.isMissing && (
                      <span className="rounded-full bg-slate-200/80 px-2 py-0.5 font-medium text-slate-700">
                        Not in dataset
                      </span>
                    )}
                    {row.hasScaleAnomaly && (
                      <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                        Flagged anomaly (as filed)
                      </span>
                    )}
                    {row.isRevised && (
                      <span className="rounded-full bg-violet-50 px-2 py-0.5 font-semibold text-violet-700">
                        Revised (from {row.revision?.originalId})
                      </span>
                    )}
                    {row.priorYearHasAnomaly && (
                      <span className="text-slate-500">
                        YoY omitted (prior FY flagged)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Honest contextual footnotes below chart */}
      {(missingYears.length > 0 || flaggedYears.length > 0) && (
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
          {flaggedYears.map((row) => (
            <div
              key={`anomaly-note-${row.filingId}`}
              className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-amber-950"
            >
              <span
                className="mt-0.5 shrink-0 font-bold text-amber-700"
                aria-hidden="true"
              >
                !
              </span>
              <p className="leading-relaxed">
                <span className="font-semibold">
                  FY {row.financialYear} ({row.filingId}) shown as filed (
                  {formatInr(row.revenueInr, 'lakhs')} revenue):
                </span>{' '}
                This is a sharp single-year drop compared to adjacent years
                while profit margin stayed similar. The original filing should
                be verified rather than assuming a different unit.{' '}
                <a
                  href="#data-issues"
                  className="font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
                >
                  See details
                </a>
              </p>
            </div>
          ))}

          {missingYears.length > 0 && (
            <p className="text-slate-500">
              <span className="font-semibold text-slate-700">
                Missing from dataset:
              </span>{' '}
              FY {missingYears.join(', FY ')} — left blank on the axis rather
              than interpolated across unobserved years.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
