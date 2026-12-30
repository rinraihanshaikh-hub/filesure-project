import { useMemo, useState } from 'react';
import sampleFilings from './data/filings.json';
import { validateFilingsInput } from './engine/validate';
import { normalizeDataset } from './engine/normalize';
import { analyzeDataset } from './engine/analyze';

import TopBar from './components/TopBar';
import CompanyHeader from './components/CompanyHeader';
import SnapshotCards from './components/SnapshotCards';
import FinancialChart from './components/FinancialChart';
import YearTimeline from './components/YearTimeline';
import DataIssuesPanel from './components/DataIssuesPanel';
import FilingsTable from './components/FilingsTable';
import JsonTesterModal from './components/JsonTesterModal';

const ORIGINAL_RAW_TEXT = JSON.stringify(sampleFilings, null, 2);

function ValidationWarningsBanner({ warnings, totalWarnings }) {
  const [expanded, setExpanded] = useState(false);

  if (!warnings || warnings.length === 0) return null;

  return (
    <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs text-sky-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="num-tabular rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">
            {totalWarnings}{' '}
            {totalWarnings === 1 ? 'input warning' : 'input warnings'}
          </span>
          <span className="font-medium text-sky-900">
            Some entries in this file need a check.
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="cursor-pointer font-semibold text-sky-800 underline underline-offset-2 hover:text-sky-950"
        >
          {expanded ? 'Hide details' : 'View details'}
        </button>
      </div>

      {expanded && (
        <ul className="mt-2.5 space-y-1 border-t border-sky-200/80 pt-2.5 text-xs text-sky-900">
          {warnings.map((warning, idx) => (
            <li
              key={`${warning.code}-${idx}`}
              className="flex items-start gap-2"
            >
              <span className="shrink-0 rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs font-semibold text-sky-800">
                {warning.code}
              </span>
              <span className="wrap-anywhere leading-relaxed">
                {warning.message}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ErrorStateView({
  error,
  warnings,
  totalWarnings,
  sourceLabel,
  onOpenJsonModal,
  onResetOriginal,
}) {
  return (
    <section
      aria-live="polite"
      className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex items-start gap-3.5">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5h.01" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
              Input Validation Error
            </span>
            {sourceLabel && (
              <span className="text-xs text-slate-500">
                Source: {sourceLabel}
              </span>
            )}
          </div>

          <h1 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Could not build company story from this input
          </h1>

          <p className="wrap-anywhere mt-2 rounded-xl border border-rose-100 bg-rose-50/70 px-3.5 py-2.5 text-sm font-medium text-rose-900">
            {error}
          </p>

          {warnings.length > 0 && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <p className="font-semibold text-slate-700">
                Validation details ({totalWarnings}{' '}
                {totalWarnings === 1 ? 'note' : 'notes'}):
              </p>
              <ul className="mt-2 space-y-1 text-slate-600">
                {warnings.slice(0, 6).map((w, idx) => (
                  <li key={`${w.code}-${idx}`} className="wrap-anywhere">
                    • {w.message}
                  </li>
                ))}
                {warnings.length > 6 && (
                  <li className="text-slate-500">
                    …and {warnings.length - 6} more warning(s).
                  </li>
                )}
              </ul>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onResetOriginal}
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700 sm:text-sm"
            >
              Reset to Original filings.json
            </button>
            <button
              type="button"
              onClick={onOpenJsonModal}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
            >
              Edit / Load Different JSON
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyFilingsView({
  company,
  note,
  warnings,
  totalWarnings,
  onOpenJsonModal,
  onResetOriginal,
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <ValidationWarningsBanner
        warnings={warnings}
        totalWarnings={totalWarnings}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          Empty Filings List
        </span>

        <h1 className="wrap-anywhere mt-3 text-2xl font-bold tracking-tight text-slate-900">
          {company}
        </h1>

        {note && (
          <p className="wrap-anywhere mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Dataset note: </span>
            {note}
          </p>
        )}

        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No filings are present in this dataset yet
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
            The JSON structure is valid, but the{' '}
            <code className="font-mono">filings</code> array is empty—so there
            are no financial trends, corporate events, or audit records to
            display.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onResetOriginal}
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700"
            >
              Reset to Original filings.json
            </button>
            <button
              type="button"
              onClick={onOpenJsonModal}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Load Another JSON
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [activeInput, setActiveInput] = useState(sampleFilings);
  const [currentRawText, setCurrentRawText] = useState(ORIGINAL_RAW_TEXT);
  const [isCustomDataset, setIsCustomDataset] = useState(false);
  const [sourceLabel, setSourceLabel] = useState('filings.json');
  const [datasetVersion, setDatasetVersion] = useState(0);

  const [displayUnit, setDisplayUnit] = useState('lakhs');
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);

  // Run the decoupled 3-layer pure JS engine whenever input changes
  const pipeline = useMemo(() => {
    const validated = validateFilingsInput(activeInput);

    if (!validated.ok || validated.status !== 'valid') {
      return {
        validated,
        normalized: null,
        analysis: null,
      };
    }

    const normalized = normalizeDataset(validated.data);
    const analysis = analyzeDataset(normalized, validated.warnings);

    return {
      validated,
      normalized,
      analysis,
    };
  }, [activeInput]);

  const handleApplyJson = (rawText, meta = {}) => {
    setActiveInput(rawText);
    setCurrentRawText(rawText);
    setIsCustomDataset(meta.isCustom ?? true);
    setSourceLabel(meta.sourceLabel ?? 'Custom JSON');
    setDatasetVersion((v) => v + 1);
  };

  const handleResetOriginal = () => {
    setActiveInput(sampleFilings);
    setCurrentRawText(ORIGINAL_RAW_TEXT);
    setIsCustomDataset(false);
    setSourceLabel('filings.json');
    setDatasetVersion((v) => v + 1);
  };

  const { validated, normalized, analysis } = pipeline;
  const hasValidStory = validated.status === 'valid' && Boolean(analysis);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopBar
        displayUnit={displayUnit}
        onUnitChange={setDisplayUnit}
        onOpenJsonModal={() => setIsJsonModalOpen(true)}
        isCustomDataset={isCustomDataset}
        hasData={hasValidStory}
        issueCount={analysis?.summary?.issueCounts?.total ?? 0}
      />

      <main className="mx-auto w-full max-w-none flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
        {validated.status === 'error' && (
          <ErrorStateView
            error={validated.error}
            warnings={validated.warnings}
            totalWarnings={validated.totalWarnings}
            sourceLabel={sourceLabel}
            onOpenJsonModal={() => setIsJsonModalOpen(true)}
            onResetOriginal={handleResetOriginal}
          />
        )}

        {validated.status === 'empty_filings' && (
          <EmptyFilingsView
            company={validated.data?.company ?? 'Unnamed Company'}
            note={validated.data?.note ?? null}
            warnings={validated.warnings}
            totalWarnings={validated.totalWarnings}
            onOpenJsonModal={() => setIsJsonModalOpen(true)}
            onResetOriginal={handleResetOriginal}
          />
        )}

        {hasValidStory && (
          <div key={datasetVersion} className="space-y-6">
            <ValidationWarningsBanner
              warnings={validated.warnings}
              totalWarnings={validated.totalWarnings}
            />

            <CompanyHeader
              summary={analysis.summary}
              isCustomDataset={isCustomDataset}
              onResetOriginal={handleResetOriginal}
            />

            <SnapshotCards
              summary={analysis.summary}
              displayUnit={displayUnit}
            />

            <FinancialChart
              financialSeries={analysis.financialSeries}
              displayUnit={displayUnit}
            />

            <YearTimeline
              timeline={analysis.timeline}
              unassignedFilings={analysis.unassignedFilings}
              displayUnit={displayUnit}
            />

            <DataIssuesPanel
              issues={analysis.issues}
              issueCounts={analysis.summary.issueCounts}
            />

            <FilingsTable
              filings={normalized.filings}
              rawFilingCount={normalized.rawFilingCount}
              financialSeries={analysis.financialSeries}
              loans={analysis.summary.loans}
              displayUnit={displayUnit}
            />
          </div>
        )}
      </main>

      <footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-none flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 xl:px-10">
          <p>
            Built strictly from supplied filing records · As-filed figures
            preserved · No assumed values or compliance claims.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsJsonModalOpen(true)}
              className="cursor-pointer font-semibold text-violet-700 hover:text-violet-900"
            >
              Test edge-case JSON
            </button>
            {isCustomDataset && (
              <button
                type="button"
                onClick={handleResetOriginal}
                className="cursor-pointer font-semibold text-slate-600 hover:text-slate-900"
              >
                Reset dataset
              </button>
            )}
          </div>
        </div>
      </footer>

      <JsonTesterModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        currentRawText={currentRawText}
        isCustomDataset={isCustomDataset}
        onApplyJson={handleApplyJson}
        onResetOriginal={handleResetOriginal}
      />
    </div>
  );
}
