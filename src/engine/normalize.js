/**
 * Layer 2: Clean & Normalize
 *
 * Converts raw validated filings into a consistent internal structure:
 *   - Standardized ISO dates (YYYY-MM-DD)
 *   - Validated consecutive Indian financial years (YYYY-YY)
 *   - All monetary values normalized to base INR (integer rupees)
 *   - Exact duplicates merged and logged; same-ID conflicts flagged separately
 *   - Revised Accounts filings linked with full revision history
 *   - Filings sorted chronologically by filing date; activeAccounts sorted by financial year
 *
 * Strict rule: Never guess, invent, or alter unverified values (e.g., missing FYs on
 * Accounts/Annual return, unit mismatches like S1239, or conflicting loan dates like S1190).
 */

const UNIT_MULTIPLIERS = {
  rupees: 1,
  lakhs: 100000,
  crores: 10000000,
};

const FINANCIAL_YEAR_FORMS = new Set(['accounts', 'annual return']);

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Iterative deep clone so normalizeDataset never shares references with caller
 * data (including nested arrays like directors) even when called directly.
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
        if (key === '__proto__') continue;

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

function finiteNumberOrNull(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Object.is(value, -0) ? 0 : value;
}

function finiteSafeIntegerOrNull(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  if (!Number.isSafeInteger(rounded)) return null;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Checks whether (year, month, day) is a real calendar date.
 */
function isRealCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Parses YYYY-MM-DD or DD/MM/YYYY into a standard ISO string.
 */
export function parseFilingDate(rawDate) {
  if (typeof rawDate !== 'string' || rawDate.trim().length === 0) {
    return { raw: rawDate ?? null, isoDate: null, format: 'missing', valid: false };
  }

  const trimmed = rawDate.trim();

  // Match YYYY-MM-DD
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      return { raw: trimmed, isoDate: trimmed, format: 'YYYY-MM-DD', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

  // Match DD/MM/YYYY
  const dmyMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      const isoDate = `${String(year).padStart(4, '0')}-${String(month).padStart(
        2,
        '0'
      )}-${String(day).padStart(2, '0')}`;
      return { raw: trimmed, isoDate, format: 'DD/MM/YYYY', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

  return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
}

/**
 * Parses and validates an Indian financial year string in strict consecutive YYYY-YY format
 * (e.g., "2016-17", "1999-00"). Never invents or rewrites malformed strings.
 */
export function parseFinancialYear(rawFy) {
  if (rawFy === null || rawFy === undefined) {
    return {
      raw: rawFy ?? null,
      financialYear: null,
      startYear: null,
      status: 'missing',
      valid: false,
    };
  }

  if (typeof rawFy !== 'string') {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

  const trimmed = rawFy.trim();
  const match = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

  const startYear = Number(match[1]);
  const endShort = Number(match[2]);
  const expectedEndShort = (startYear + 1) % 100;

  if (endShort !== expectedEndShort) {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

  return {
    raw: trimmed,
    financialYear: trimmed,
    startYear,
    status: 'valid',
    valid: true,
  };
}

/**
 * Converts a valid ISO date (YYYY-MM-DD) into an Indian financial year (Apr-Mar),
 * e.g., 2016-07-11 -> "2016-17", 2019-02-15 -> "2018-19".
 */
export function dateToFinancialYear(isoDate) {
  if (typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const startYear = month >= 4 ? year : year - 1;
  const endShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endShort}`;
}

/**
 * Converts a finite numeric value + unit ("rupees", "lakhs", "crores") into a safe integer in rupees.
 * Returns null if the value is invalid, unit is unrecognized, or result exceeds safe integer bounds.
 */
export function toRupees(amount, unit) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  if (typeof unit !== 'string') return null;

  const normalizedUnit = unit.trim().toLowerCase();
  const multiplier = UNIT_MULTIPLIERS[normalizedUnit];
  if (!multiplier) return null;

  const result = Math.round(amount * multiplier);
  if (!Number.isSafeInteger(result)) return null;
  return Object.is(result, -0) ? 0 : result;
}

/**
 * Builds a deterministic fingerprint for exact-duplicate comparison.
 * Uses normalized ISO date so identical filings differing only in date format
 * (e.g., 29/10/2019 vs 2019-10-29) match as exact duplicates, while preserving
 * raw figures so records with unknown units and distinct values do not collide.
 */
function buildDuplicateKey(record) {
  return JSON.stringify({
    id: record.id,
    form: record.form,
    isoDate: record.isoDate,
    rawFiledIfInvalid: record.dateValid ? null : record.rawFiled,
    financialYear: record.financialYear,
    rawFinancialYearIfInvalid:
      record.financialYearStatus === 'invalid' ? record.rawFinancialYear : null,
    unit: record.rawUnit,
    rawRevenue: record.rawRevenue,
    rawProfit: record.rawProfit,
    revenueInr: record.revenueInr,
    profitInr: record.profitInr,
    capitalInr: record.capitalInr,
    raisedInr: record.raisedInr,
    amountInr: record.amountInr,
    shares: record.shares,
    shareholders: record.shareholders,
    lender: record.lender,
    name: record.name,
    directors: record.directors,
    note: record.note,
  });
}

function normalizeSingleFiling(raw, originalIndex) {
  const clonedRaw = safeClone(raw);
  const parsedDate = parseFilingDate(clonedRaw.filed);
  const parsedFy = parseFinancialYear(clonedRaw.financial_year);

  const hasExplicitId =
    typeof clonedRaw.id === 'string' && clonedRaw.id.trim().length > 0;
  const id = hasExplicitId ? clonedRaw.id.trim() : `ROW-${originalIndex + 1}`;
  const recordKey = `${id}::${originalIndex}`;

  const form =
    typeof clonedRaw.form === 'string' && clonedRaw.form.trim().length > 0
      ? clonedRaw.form.trim()
      : 'Unknown';
  const normalizedForm = form.toLowerCase();
  const isAccounts = normalizedForm === 'accounts';
  const isFinancialYearForm = FINANCIAL_YEAR_FORMS.has(normalizedForm);

  const rawUnit =
    typeof clonedRaw.unit === 'string' && clonedRaw.unit.trim().length > 0
      ? clonedRaw.unit.trim().toLowerCase()
      : null;

  const hasKnownUnit = rawUnit !== null && Object.hasOwn(UNIT_MULTIPLIERS, rawUnit);

  const rawRevenue = finiteNumberOrNull(clonedRaw.revenue);
  const rawProfit = finiteNumberOrNull(clonedRaw.profit);

  const revenueInr =
    rawRevenue !== null && hasKnownUnit ? toRupees(rawRevenue, rawUnit) : null;
  const profitInr =
    rawProfit !== null && hasKnownUnit ? toRupees(rawProfit, rawUnit) : null;

  const capitalInr = finiteSafeIntegerOrNull(clonedRaw.capital_inr);
  const raisedInr = finiteSafeIntegerOrNull(clonedRaw.raised_inr);
  const amountInr = finiteSafeIntegerOrNull(clonedRaw.amount_inr);

  const shares = finiteNumberOrNull(clonedRaw.shares);
  const shareholders = finiteNumberOrNull(clonedRaw.shareholders);

  // Never invent a financial year from filing date for Accounts or Annual return forms.
  // Event filings (null financial_year) map onto India's Apr-Mar financial year from filed date.
  const derivedFinancialYear = parsedFy.valid
    ? parsedFy.financialYear
    : !isFinancialYearForm && parsedFy.status === 'missing' && parsedDate.valid
    ? dateToFinancialYear(parsedDate.isoDate)
    : null;

  return {
    originalIndex,
    recordKey,
    id,
    hasExplicitId,
    form,
    rawFiled: parsedDate.raw,
    isoDate: parsedDate.isoDate,
    dateFormat: parsedDate.format,
    dateValid: parsedDate.valid,
    rawFinancialYear: parsedFy.raw,
    financialYear: parsedFy.financialYear,
    financialYearStart: parsedFy.startYear,
    financialYearStatus: parsedFy.status,
    derivedFinancialYear,
    rawUnit,
    unitValid: isAccounts ? hasKnownUnit : true,
    rawRevenue,
    rawProfit,
    revenueInr,
    profitInr,
    capitalInr,
    raisedInr,
    amountInr,
    shares,
    shareholders,
    lender:
      typeof clonedRaw.lender === 'string' && clonedRaw.lender.trim().length > 0
        ? clonedRaw.lender.trim()
        : null,
    name:
      typeof clonedRaw.name === 'string' && clonedRaw.name.trim().length > 0
        ? clonedRaw.name.trim()
        : null,
    directors: Array.isArray(clonedRaw.directors)
      ? clonedRaw.directors
          .filter((d) => typeof d === 'string' && d.trim().length > 0)
          .map((d) => d.trim())
      : null,
    note:
      typeof clonedRaw.note === 'string' && clonedRaw.note.trim().length > 0
        ? clonedRaw.note.trim()
        : null,
    // Populated during deduplication, conflict detection & revision resolution
    mergedDuplicates: [],
    hasIdConflict: false,
    isSuperseded: false,
    supersededBy: null,
    supersedes: null,
    supersededIds: [],
    raw: clonedRaw,
  };
}

/**
 * Normalizes a validated dataset ({ company, note, filings }).
 */
export function normalizeDataset(validatedData) {
  const rawFilings = validatedData?.filings ?? [];
  const parsed = rawFilings.map((entry, idx) => normalizeSingleFiling(entry, idx));

  const nonStandardDates = [];
  const invalidDates = [];
  const invalidFinancialYears = [];
  const unknownUnits = [];

  for (const record of parsed) {
    if (!record.dateValid) {
      invalidDates.push({
        id: record.id,
        recordKey: record.recordKey,
        rawFiled: record.rawFiled,
      });
    } else if (record.dateFormat !== 'YYYY-MM-DD') {
      nonStandardDates.push({
        id: record.id,
        recordKey: record.recordKey,
        rawFiled: record.rawFiled,
        isoDate: record.isoDate,
        format: record.dateFormat,
      });
    }

    if (record.financialYearStatus === 'invalid') {
      invalidFinancialYears.push({
        id: record.id,
        recordKey: record.recordKey,
        form: record.form,
        rawFinancialYear: record.rawFinancialYear,
      });
    }

    if (!record.unitValid) {
      unknownUnits.push({
        id: record.id,
        recordKey: record.recordKey,
        rawUnit: record.rawUnit,
      });
    }
  }

  // 1. Detect & merge exact duplicates (preferring the YYYY-MM-DD copy as canonical)
  const dedupMap = new Map();

  for (const record of parsed) {
    const key = buildDuplicateKey(record);

    if (!dedupMap.has(key)) {
      dedupMap.set(key, record);
    } else {
      const existing = dedupMap.get(key);

      let kept = existing;
      let dropped = record;
      if (existing.dateFormat !== 'YYYY-MM-DD' && record.dateFormat === 'YYYY-MM-DD') {
        kept = record;
        dropped = existing;
        kept.mergedDuplicates = [...existing.mergedDuplicates];
        existing.mergedDuplicates = [];
        dedupMap.set(key, kept);
      }

      kept.mergedDuplicates.push({
        id: dropped.id,
        recordKey: dropped.recordKey,
        rawFiled: dropped.rawFiled,
        dateFormat: dropped.dateFormat,
        originalIndex: dropped.originalIndex,
      });
    }
  }

  const deduplicated = Array.from(dedupMap.values());

  // Build one clean summary entry per deduplicated filing (even for 3+ copies)
  const duplicatesRemoved = deduplicated
    .filter((record) => record.mergedDuplicates.length > 0)
    .map((record) => ({
      id: record.id,
      recordKey: record.recordKey,
      form: record.form,
      financialYear: record.financialYear,
      isoDate: record.isoDate,
      duplicateCount: record.mergedDuplicates.length,
      totalOccurrences: record.mergedDuplicates.length + 1,
      rawDateVariants: Array.from(
        new Set([
          record.rawFiled,
          ...record.mergedDuplicates.map((d) => d.rawFiled),
        ])
      ),
    }));

  // 2. Detect non-identical records sharing the same explicit filing ID
  const byExplicitId = new Map();
  for (const record of deduplicated) {
    if (!record.hasExplicitId) continue;
    if (!byExplicitId.has(record.id)) {
      byExplicitId.set(record.id, []);
    }
    byExplicitId.get(record.id).push(record);
  }

  const duplicateIdConflicts = [];
  for (const [id, group] of byExplicitId.entries()) {
    if (group.length <= 1) continue;
    for (const record of group) {
      record.hasIdConflict = true;
    }
    duplicateIdConflicts.push({
      id,
      count: group.length,
      recordKeys: group.map((r) => r.recordKey),
      forms: group.map((r) => r.form),
      dates: group.map((r) => r.isoDate ?? r.rawFiled),
    });
  }

  // 3. Check if the deduplicated input sequence was out of chronological order
  //    Track the latest date seen so far (maxValidRecord) so consecutive out-of-order
  //    rows like S1130 and S1131 are both flagged.
  const outOfOrderFilings = [];
  let maxValidRecord = null;
  for (const record of deduplicated) {
    if (!record.dateValid) continue;
    if (maxValidRecord && record.isoDate < maxValidRecord.isoDate) {
      outOfOrderFilings.push({
        id: record.id,
        recordKey: record.recordKey,
        isoDate: record.isoDate,
        precededById: maxValidRecord.id,
        precededByDate: maxValidRecord.isoDate,
      });
    } else if (!maxValidRecord || record.isoDate > maxValidRecord.isoDate) {
      maxValidRecord = record;
    }
  }

  // 4. Sort filings chronologically by ISO date (invalid dates placed at the end)
  const filings = [...deduplicated].sort((a, b) => {
    if (a.dateValid && b.dateValid) {
      if (a.isoDate !== b.isoDate) return a.isoDate.localeCompare(b.isoDate);
      return a.originalIndex - b.originalIndex;
    }
    if (a.dateValid) return -1;
    if (b.dateValid) return 1;
    return a.originalIndex - b.originalIndex;
  });

  // 5. Resolve multiple Accounts filings for the same valid financial year (revisions)
  const accountsByFy = new Map();
  for (const record of filings) {
    if (
      record.form.toLowerCase() === 'accounts' &&
      record.financialYearStatus === 'valid' &&
      record.financialYear
    ) {
      if (!accountsByFy.has(record.financialYear)) {
        accountsByFy.set(record.financialYear, []);
      }
      accountsByFy.get(record.financialYear).push(record);
    }
  }

  const revisions = [];
  for (const [financialYear, list] of accountsByFy.entries()) {
    if (list.length <= 1) continue;

    // Sort oldest -> newest so the last element is the active filing.
    // Valid-date filings always rank ahead of invalid-date filings so an unparseable
    // date cannot accidentally supersede a dated filing.
    const ordered = [...list].sort((a, b) => {
      if (a.dateValid !== b.dateValid) {
        return a.dateValid ? 1 : -1;
      }
      if (a.dateValid && b.dateValid && a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      const aRev = (a.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      const bRev = (b.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      if (aRev !== bRev) return aRev - bRev;
      return a.originalIndex - b.originalIndex;
    });

    const latest = ordered[ordered.length - 1];
    const earlierList = ordered.slice(0, -1);
    const earliest = earlierList[0];
    const previous = earlierList[earlierList.length - 1];

    for (const older of earlierList) {
      older.isSuperseded = true;
      older.supersededBy = latest.id;
    }
    latest.supersedes = previous.id;
    latest.supersededIds = earlierList.map((r) => r.id);

    revisions.push({
      financialYear,
      revisionCount: earlierList.length,
      originalId: earliest.id,
      originalFiled: earliest.isoDate,
      revisedId: latest.id,
      revisedFiled: latest.isoDate,
      note: latest.note,
      isExplicitRevision: (latest.note ?? '').toLowerCase().includes('revised'),
      originalRevenueInr: earliest.revenueInr,
      revisedRevenueInr: latest.revenueInr,
      revenueDeltaInr:
        latest.revenueInr !== null && earliest.revenueInr !== null
          ? latest.revenueInr - earliest.revenueInr
          : null,
      originalProfitInr: earliest.profitInr,
      revisedProfitInr: latest.profitInr,
      profitDeltaInr:
        latest.profitInr !== null && earliest.profitInr !== null
          ? latest.profitInr - earliest.profitInr
          : null,
      supersededFilings: earlierList.map((older) => ({
        id: older.id,
        recordKey: older.recordKey,
        filed: older.isoDate,
        revenueInr: older.revenueInr,
        profitInr: older.profitInr,
        note: older.note,
      })),
    });
  }

  // 6. Sort active Accounts explicitly by financialYearStart ascending
  //    (accounts with missing/invalid financial year are kept at the end, never dropped)
  const activeAccounts = filings
    .filter((f) => f.form.toLowerCase() === 'accounts' && !f.isSuperseded)
    .sort((a, b) => {
      const aHasFy = a.financialYearStart !== null;
      const bHasFy = b.financialYearStart !== null;
      if (aHasFy && bHasFy && a.financialYearStart !== b.financialYearStart) {
        return a.financialYearStart - b.financialYearStart;
      }
      if (aHasFy !== bHasFy) return aHasFy ? -1 : 1;
      if (a.dateValid && b.dateValid && a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      return a.originalIndex - b.originalIndex;
    });

  // 7. Track distinct valid currency units seen across Accounts filings
  const accountUnitsUsed = Array.from(
    new Set(
      filings
        .filter(
          (f) => f.form.toLowerCase() === 'accounts' && f.unitValid && f.rawUnit
        )
        .map((f) => f.rawUnit)
    )
  );

  return {
    company: validatedData?.company ?? 'Unnamed Company',
    note: validatedData?.note ?? null,
    rawFilingCount: rawFilings.length,
    filings,
    activeAccounts,
    metadata: {
      duplicatesRemoved,
      duplicateIdConflicts,
      revisions,
      nonStandardDates,
      invalidDates,
      invalidFinancialYears,
      unknownUnits,
      outOfOrderFilings,
      accountUnitsUsed,
    },
  };
}
