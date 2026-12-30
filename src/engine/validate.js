/**
 * Layer 1: Input Validation
 *
 * Checks raw JSON strings or parsed objects before they enter the data engine.
 * Based strictly on the actual fields and form names present in filings.json:
 *   Top-level: { company, note, filings: [...] }
 *   Financial-year forms: "Accounts", "Annual return"
 *   Event forms (null financial_year allowed):
 *     "Incorporation", "Share allotment", "Loan registered",
 *     "Director left", "Director joined", "Loan repaid"
 *
 * Never mutates the original input, never invents replacement values,
 * and never throws on malformed data.
 */

export const VALIDATION_LIMITS = {
  MAX_RAW_INPUT_CHARS: 5_000_000, // ~5 MB safety limit for raw JSON text
  MAX_FILINGS_COUNT: 5_000, // Hard ceiling to protect browser memory
  LARGE_DATASET_WARNING_THRESHOLD: 200, // Soft warning only (dataset still loads)
  LONG_COMPANY_NAME_CHARS: 150, // Soft warning only
  LONG_NOTE_CHARS: 500, // Soft warning only
  MAX_WARNINGS: 50, // Cap displayed warnings + append one overflow summary
};

const REQUIRED_STRING_FIELDS = ['id', 'form', 'filed'];

const FINANCIAL_YEAR_FORMS = new Set(['accounts', 'annual return']);

const ACCOUNTS_REQUIRED_NUMERIC_FIELDS = ['revenue', 'profit'];

const NUMERIC_FIELDS = [
  'revenue',
  'profit',
  'capital_inr',
  'raised_inr',
  'amount_inr',
  'shares',
  'shareholders',
];

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Iteratively clones plain objects and arrays so:
 *   1. Deeply nested inputs cannot overflow the JavaScript call stack.
 *   2. Nested arrays (such as "directors") are independent copies.
 *   3. Dangerous "__proto__" own properties are skipped safely.
 *   4. Circular in-memory references do not cause infinite loops.
 */
function safeClone(root) {
  if (!Array.isArray(root) && !isPlainObject(root)) {
    return root;
  }

  const seen = new WeakMap();
  const rootCopy = Array.isArray(root) ? [] : {};
  seen.set(root, rootCopy);

  const stack = [{ source: root, target: rootCopy }];

  while (stack.length > 0) {
    const { source, target } = stack.pop();

    if (Array.isArray(source)) {
      for (let i = 0; i < source.length; i += 1) {
        const val = source[i];
        if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            target[i] = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            target[i] = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        } else {
          target[i] = val;
        }
      }
    } else {
      for (const key of Object.keys(source)) {
        if (key === '__proto__') {
          continue;
        }

        const val = source[key];
        let clonedVal = val;

        if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            clonedVal = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            clonedVal = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        }

        Object.defineProperty(target, key, {
          value: clonedVal,
          enumerable: true,
          writable: true,
          configurable: true,
        });
      }
    }
  }

  return rootCopy;
}

/**
 * Validates raw JSON text or an already-parsed object.
 *
 * @param {string | object | null | undefined} input
 * @returns {{
 *   ok: boolean,
 *   status: 'valid' | 'empty_filings' | 'error',
 *   error: string | null,
 *   warnings: Array<{ code: string, message: string }>,
 *   totalWarnings: number,
 *   data: { company: string, note: string | null, filings: Array<object> } | null
 * }}
 */
export function validateFilingsInput(input) {
  const warnings = [];
  let totalWarnings = 0;
  let suppressedWarnings = 0;

  function addWarning(code, message) {
    totalWarnings += 1;
    if (warnings.length < VALIDATION_LIMITS.MAX_WARNINGS) {
      warnings.push({ code, message });
    } else {
      suppressedWarnings += 1;
    }
  }

  function finalizeWarnings() {
    if (suppressedWarnings > 0) {
      return [
        ...warnings,
        {
          code: 'WARNINGS_TRUNCATED',
          message: `${suppressedWarnings} additional warning(s) were omitted to keep the output readable.`,
        },
      ];
    }
    return warnings;
  }

  function buildError(error) {
    return {
      ok: false,
      status: 'error',
      error,
      warnings: finalizeWarnings(),
      totalWarnings,
      data: null,
    };
  }

  // 1. Guard against completely empty input
  if (input === null || input === undefined) {
    return buildError(
      'No input provided. Please paste or upload a JSON dataset.'
    );
  }

  let parsed = input;

  // 2. If the input is a string (e.g., pasted or uploaded), check size and parse safely
  if (typeof input === 'string') {
    if (input.length > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
      return buildError(
        'Input exceeds the 5 MB safety limit. Please provide a smaller JSON dataset.'
      );
    }

    const trimmed = input.trim();
    if (trimmed.length === 0) {
      return buildError(
        'Input is empty. Please paste or upload a valid JSON dataset.'
      );
    }

    try {
      parsed = JSON.parse(trimmed);
    } catch {
      return buildError(
        'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.'
      );
    }
  }

  // 3. Top-level value must be a JSON object (not an array, number, string, or null)
  if (!isPlainObject(parsed)) {
    return buildError(
      'Expected a JSON object containing a company name and a "filings" list.'
    );
  }

  // 4. The "filings" property must exist, be an array, and stay within extreme safety limit
  if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
    return buildError('Missing required "filings" field in the JSON dataset.');
  }

  if (!Array.isArray(parsed.filings)) {
    return buildError('The "filings" field must be an array of filing records.');
  }

  if (parsed.filings.length > VALIDATION_LIMITS.MAX_FILINGS_COUNT) {
    return buildError(
      `Dataset exceeds the safety limit of ${VALIDATION_LIMITS.MAX_FILINGS_COUNT} filings (${parsed.filings.length} provided).`
    );
  }

  // 5. Read "company" safely (warn and fall back if missing/blank/non-string)
  let company = 'Unnamed Company';
  if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
    company = parsed.company.trim();
    if (company.length > VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS) {
      addWarning(
        'LONG_COMPANY_NAME',
        `Company name is unusually long (${company.length} characters).`
      );
    }
  } else {
    addWarning(
      'MISSING_COMPANY_NAME',
      'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.'
    );
  }

  // 6. Read optional "note" safely
  let note = null;
  if (parsed.note !== undefined && parsed.note !== null) {
    if (typeof parsed.note === 'string') {
      const trimmedNote = parsed.note.trim();
      if (trimmedNote.length > 0) {
        note = trimmedNote;
        if (note.length > VALIDATION_LIMITS.LONG_NOTE_CHARS) {
          addWarning(
            'LONG_NOTE',
            `Dataset note is unusually long (${note.length} characters).`
          );
        }
      }
    } else {
      addWarning(
        'INVALID_NOTE_FIELD',
        'The top-level "note" field is not text and was ignored.'
      );
    }
  }

  // 7. Valid dataset with an explicitly empty filings array -> empty_filings state
  if (parsed.filings.length === 0) {
    return {
      ok: true,
      status: 'empty_filings',
      error: null,
      warnings: finalizeWarnings(),
      totalWarnings,
      data: {
        company,
        note,
        filings: [],
      },
    };
  }

  // 8. Inspect and safely clone each entry inside "filings"
  const validFilings = [];
  let skippedEntries = 0;

  parsed.filings.forEach((entry, index) => {
    if (!isPlainObject(entry)) {
      skippedEntries += 1;
      addWarning(
        'INVALID_FILING_ENTRY',
        `Skipped filing at index ${index} because it is not a valid JSON object.`
      );
      return;
    }

    const label =
      typeof entry.id === 'string' && entry.id.trim().length > 0
        ? `Filing ${entry.id.trim()} (index ${index})`
        : `Filing at index ${index}`;

    // Distinguish missing (absent/undefined/null) vs invalid (wrong type or blank string)
    const missingFields = [];
    const invalidFields = [];

    for (const field of REQUIRED_STRING_FIELDS) {
      const hasField = Object.prototype.hasOwnProperty.call(entry, field);
      const value = hasField ? entry[field] : undefined;

      if (!hasField || value === undefined || value === null) {
        missingFields.push(field);
      } else if (typeof value !== 'string' || value.trim().length === 0) {
        invalidFields.push(field);
      }
    }

    if (missingFields.length > 0) {
      addWarning(
        'INCOMPLETE_FILING_ENTRY',
        `${label} is missing expected field(s): ${missingFields.join(', ')}.`
      );
    }

    if (invalidFields.length > 0) {
      addWarning(
        'INVALID_FILING_FIELD',
        `${label} has an invalid or blank value for field(s): ${invalidFields.join(
          ', '
        )} (expected a non-empty string).`
      );
    }

    const formName =
      typeof entry.form === 'string' ? entry.form.trim() : '';
    const normalizedForm = formName.toLowerCase();
    const requiresFinancialYear = FINANCIAL_YEAR_FORMS.has(normalizedForm);
    const isAccounts = normalizedForm === 'accounts';

    // Check financial_year:
    // - Accounts and Annual return require a non-empty string financial_year
    // - Event filings may have null or omitted financial_year
    const hasFy =
      Object.prototype.hasOwnProperty.call(entry, 'financial_year') &&
      entry.financial_year !== undefined;

    if (!hasFy || entry.financial_year === null) {
      if (requiresFinancialYear) {
        const reason = !hasFy ? 'missing' : 'null';
        addWarning(
          'MISSING_FINANCIAL_YEAR',
          `${label} (${formName}) has a ${reason} "financial_year" value.`
        );
      }
    } else if (
      typeof entry.financial_year !== 'string' ||
      entry.financial_year.trim().length === 0
    ) {
      addWarning(
        'INVALID_FINANCIAL_YEAR',
        `${label} has an invalid "financial_year" value (expected a non-empty string${
          requiresFinancialYear ? '' : ' or null'
        }).`
      );
    }

    // For Accounts entries, warn if revenue or profit is missing (do not invent values)
    if (isAccounts) {
      for (const field of ACCOUNTS_REQUIRED_NUMERIC_FIELDS) {
        const hasField =
          Object.prototype.hasOwnProperty.call(entry, field) &&
          entry[field] !== undefined;
        if (!hasField) {
          addWarning(
            'MISSING_FINANCIAL_FIELD',
            `${label} (${formName}) is missing expected "${field}" field.`
          );
        }
      }
    }

    // Check directors: when present, must be an array of non-empty strings
    if (
      Object.prototype.hasOwnProperty.call(entry, 'directors') &&
      entry.directors !== undefined
    ) {
      const validDirectorsArray =
        Array.isArray(entry.directors) &&
        entry.directors.every(
          (name) => typeof name === 'string' && name.trim().length > 0
        );

      if (!validDirectorsArray) {
        addWarning(
          'INVALID_DIRECTORS_FIELD',
          `${label} has an invalid "directors" field (expected a list of director names).`
        );
      }
    }

    // Check known numeric fields from the filings schema when present
    for (const field of NUMERIC_FIELDS) {
      if (
        Object.prototype.hasOwnProperty.call(entry, field) &&
        entry[field] !== undefined
      ) {
        const value = entry[field];
        if (typeof value !== 'number' || !Number.isFinite(value)) {
          addWarning(
            'INVALID_NUMERIC_FIELD',
            `${label} has a non-numeric or invalid value for "${field}".`
          );
        }
      }
    }

    validFilings.push(safeClone(entry));
  });

  // 9. If filings was non-empty but every entry was invalid -> error (not empty_filings)
  if (validFilings.length === 0) {
    return buildError('None of the entries in "filings" were valid JSON objects.');
  }

  // 10. Soft informational warning for normal large datasets
  if (validFilings.length > VALIDATION_LIMITS.LARGE_DATASET_WARNING_THRESHOLD) {
    const skippedNote =
      skippedEntries > 0
        ? `; ${skippedEntries} invalid ${
            skippedEntries === 1 ? 'entry was' : 'entries were'
          } skipped`
        : '';
    addWarning(
      'LARGE_DATASET',
      `Large dataset detected (${validFilings.length} valid filings loaded${skippedNote}).`
    );
  }

  return {
    ok: true,
    status: 'valid',
    error: null,
    warnings: finalizeWarnings(),
    totalWarnings,
    data: {
      company,
      note,
      filings: validFilings,
    },
  };
}
