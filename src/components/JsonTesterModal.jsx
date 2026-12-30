import { useEffect, useRef, useState } from 'react';
import { EDGE_CASE_PRESETS } from '../data/edgeCasePresets';
import { VALIDATION_LIMITS } from '../engine/validate';

export default function JsonTesterModal({
  isOpen,
  onClose,
  currentRawText = '',
  isCustomDataset = false,
  onApplyJson,
  onResetOriginal,
}) {
  const [draftText, setDraftText] = useState(currentRawText);
  const [uploadError, setUploadError] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState(null);
  const fileInputRef = useRef(null);

  // Sync textarea with the active dataset whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      setDraftText(currentRawText);
      setUploadError(null);
      setUploadedFileName(null);
    }
  }, [isOpen, currentRawText]);

  // Allow closing with the Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePresetClick = (preset) => {
    setUploadError(null);
    setUploadedFileName(null);

    if (preset.id === 'original') {
      onResetOriginal();
      onClose();
      return;
    }

    const rawText = preset.getRawText();
    setDraftText(rawText);
    onApplyJson(rawText, { isCustom: true, sourceLabel: preset.label });
    onClose();
  };

  const handleFileChange = (event) => {
    setUploadError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    // Guard against huge files before reading into browser memory
    if (file.size > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
      setUploadError(
        'Selected file exceeds the 5 MB safety limit. Please choose a smaller JSON file.'
      );
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setDraftText(content);
      setUploadedFileName(file.name);
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected file. Please try again.');
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onApplyJson(draftText, {
      isCustom: true,
      sourceLabel: uploadedFileName || 'Pasted JSON',
    });
    onClose();
  };

  const charCount = draftText.length;
  const exceedsSizeLimit = charCount > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="json-tester-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="json-tester-title"
              className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
            >
              Load or Test JSON Dataset
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Upload a <code className="font-mono">.json</code> file, paste raw
              filings data, or run a 1-click edge-case preset through the
              validation engine.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          {/* 1-Click Edge-Case Presets */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Quick Edge-Case Presets (1-Click Apply)
              </h3>
              {isCustomDataset && (
                <span className="rounded-full bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700">
                  Custom dataset active
                </span>
              )}
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {EDGE_CASE_PRESETS.map((preset) => {
                const isOriginalPreset = preset.id === 'original';
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className={`group flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition ${
                      isOriginalPreset
                        ? 'border-violet-200 bg-violet-50/60 hover:border-violet-300 hover:bg-violet-50'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold ${
                        isOriginalPreset
                          ? 'text-violet-800'
                          : 'text-slate-900 group-hover:text-violet-700'
                      }`}
                    >
                      {preset.label}
                    </span>
                    <span className="mt-1 text-xs leading-snug text-slate-500">
                      {preset.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom JSON Form */}
          <form
            id="custom-json-form"
            onSubmit={handleSubmit}
            className="space-y-3 border-t border-slate-200 pt-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="raw-json-textarea"
                className="text-xs font-bold tracking-wider text-slate-500 uppercase"
              >
                Raw JSON Input
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json,text/plain"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-3.5 w-3.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5" />
                    <path d="M4 13.5v1.5a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5v-1.5" />
                  </svg>
                  Upload .json file
                </button>

                {draftText.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftText('');
                      setUploadedFileName(null);
                      setUploadError(null);
                    }}
                    className="cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {uploadedFileName && (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                Loaded file:{' '}
                <span className="font-mono font-semibold">
                  {uploadedFileName}
                </span>{' '}
                — click <span className="font-semibold">Apply JSON</span> below
                to inspect it.
              </p>
            )}

            {uploadError && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-800">
                {uploadError}
              </p>
            )}

            <textarea
              id="raw-json-textarea"
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              rows={10}
              spellCheck={false}
              placeholder='Paste JSON here, e.g. { "company": "Example Pvt Ltd", "filings": [...] }'
              className="w-full rounded-xl border border-slate-300 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span
                className={`num-tabular ${
                  exceedsSizeLimit
                    ? 'font-semibold text-rose-700'
                    : 'text-slate-500'
                }`}
              >
                {charCount.toLocaleString('en-IN')} characters
                {exceedsSizeLimit
                  ? ' (exceeds 5 MB safety limit — Layer 1 will reject safely)'
                  : ''}
              </span>
              <span className="text-slate-400">
                Original <code className="font-mono">filings.json</code> is
                never modified.
              </span>
            </div>
          </form>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-6">
          <div>
            {isCustomDataset && (
              <button
                type="button"
                onClick={() => {
                  onResetOriginal();
                  onClose();
                }}
                className="cursor-pointer text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                Reset to Original Dataset
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="custom-json-form"
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700"
            >
              Apply JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
