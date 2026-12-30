/**
 * Layer 3: Rule-Based Analysis, Anomaly Detection & Company Story Builder
 *
 * Consumes normalized data from Layer 2 (+ optional Layer 1 warnings) and outputs:
 *   - summary: snapshot metrics, capital/loan overview, director history, exact issue counts, story points
 *   - financialSeries: consecutive FY rows (including explicit missing-year gaps), margins, YoY, anomaly flags
 *   - timeline: chronological FY cards combining Accounts, Annual Returns, and corporate events
 *   - unassignedFilings: any filings without a valid/derived FY so nothing is silently dropped
 *   - issues: deduplicated, categorized findings (verify | gaps | cleaned) with Filing IDs
 *
 * Strict rules:
 *   - Never alter or invent unverified values (S1239 stays ₹8.91L; S1190 stays 2019-06-30).
 *   - Never label anyone a "current director".
 *   - Never claim a loan is suspicious solely because its registration isn't in this dataset.
 *   - Never make legal/compliance claims about missing records or filing dates.
 *   - Never double-count the same finding in issueCounts.
 */

import { formatDate, formatInr, formatInrExact, formatPercent, formatSignedInr } from './format';

/**
 * Easy-to-adjust detection thresholds. Can also be overridden via options.thresholds.
 */
export const ANALYSIS_THRESHOLDS = {
  // Single-year sharp scale anomaly: revenue drops >= 90% vs prior year AND rebounds >= 10x next year
  SCALE_DROP_MIN_RATIO: 0.9,
  SCALE_REBOUND_MIN_MULTIPLE: 10,
  // Profit margin similarity band (percentage points) used as supporting observation
  MARGIN_SIMILARITY_MAX_PP: 5,
  // Filing-date cycle observation: days after FY end exceeding median by > 60 days
  FILING_CYCLE_OUTLIER_DAYS: 60,
  // Minimum valid Accounts years needed before checking filing-date cycle outliers
  MIN_YEARS_FOR_FILING_CYCLE_CHECK: 3,
};

function startYearToFyLabel(startYear) {
  const endShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endShort}`;
}

function parseStartYearFromFy(fy) {
  if (typeof fy !== 'string') return null;
  const match = /^(\d{4})-(\d{2})$/.exec(fy);
  return match ? Number(match[1]) : null;
}

/**
 * Computes days elapsed from 31 March of (startYear + 1) to isoDate.
 */
function daysAfterFinancialYearEnd(startYear, isoDate) {
  if (typeof startYear !== 'number' || typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

  const fyEndUtc = Date.UTC(startYear + 1, 2, 31); // March 31 of (startYear + 1)
  const filedUtc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Math.round((filedUtc - fyEndUtc) / 86_400_000);
}

function computeMedian(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function computeProfitMarginPct(revenueInr, profitInr) {
  if (
    typeof revenueInr !== 'number' ||
    typeof profitInr !== 'number' ||
    revenueInr <= 0
  ) {
    return null;
  }
  return (profitInr / revenueInr) * 100;
}

function buildLoanKey(lender, amountInr) {
  const normLender = (lender ?? '').trim().toLowerCase();
  const normAmount = typeof amountInr === 'number' ? String(amountInr) : 'unknown';
  return `${normLender}::${normAmount}`;
}

/**
 * Analyzes director history strictly from Incorporation, Director joined, and Director left records.
 * Never claims anyone is a "current director".
 */
function analyzeDirectors(filings) {
  const activeMap = new Map(); // lowercase name -> display name
  const initial = [];
  const departed = [];
  const events = [];
  let hasIncorporationRecord = false;
  let lastRecordedChangeDate = null;
  let lastRecordedChangeFilingIds = [];

  function recordChangeDate(isoDate, id) {
    if (!isoDate) return;
    if (!lastRecordedChangeDate || isoDate > lastRecordedChangeDate) {
      lastRecordedChangeDate = isoDate;
      lastRecordedChangeFilingIds = [id];
    } else if (isoDate === lastRecordedChangeDate) {
      lastRecordedChangeFilingIds.push(id);
    }
  }

  for (const record of filings) {
    const form = record.form.toLowerCase();

    if (form === 'incorporation' && Array.isArray(record.directors)) {
      hasIncorporationRecord = true;
      for (const name of record.directors) {
        const key = name.toLowerCase();
        if (!activeMap.has(key)) {
          activeMap.set(key, name);
          initial.push(name);
        }
      }
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'incorporation',
        directors: [...record.directors],
        date: record.isoDate,
        filingId: record.id,
      });
    } else if (form === 'director joined' && record.name) {
      const key = record.name.toLowerCase();
      activeMap.set(key, record.name);
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'joined',
        name: record.name,
        date: record.isoDate,
        filingId: record.id,
      });
    } else if (form === 'director left' && record.name) {
      const key = record.name.toLowerCase();
      const displayName = activeMap.get(key) ?? record.name;
      activeMap.delete(key);
      departed.push({
        name: displayName,
        date: record.isoDate,
        filingId: record.id,
      });
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'left',
        name: displayName,
        date: record.isoDate,
        filingId: record.id,
      });
    }
  }

  const perAvailableFilings = Array.from(activeMap.values());
  let note = 'No director records are present in this dataset.';
  if (perAvailableFilings.length > 0 || departed.length > 0) {
    note = lastRecordedChangeDate
      ? `Based on available filings up to ${formatDate(
          lastRecordedChangeDate
        )}; later board changes cannot be confirmed from this dataset.`
      : 'Derived only from available filings in this dataset; later board changes cannot be confirmed.';
  }

  return {
    perAvailableFilings,
    initial,
    departed,
    events,
    hasIncorporationRecord,
    lastRecordedChangeDate,
    lastRecordedChangeFilingIds,
    note,
  };
}

/**
 * Analyzes loans by pairing Loan registered and Loan repaid records.
 * - Flags a date conflict in `verify` when repayment precedes earliest matching registration.
 * - Places repayments with no matching registration in `gaps` (neutral, never called suspicious).
 */
function analyzeLoans(filings) {
  const registrations = filings.filter(
    (f) => f.form.toLowerCase() === 'loan registered'
  );
  const repayments = filings.filter(
    (f) => f.form.toLowerCase() === 'loan repaid'
  );

  const regsByKey = new Map();
  for (const reg of registrations) {
    const key = buildLoanKey(reg.lender, reg.amountInr);
    if (!regsByKey.has(key)) regsByKey.set(key, []);
    regsByKey.get(key).push(reg);
  }

  const dateConflicts = [];
  const repaymentsWithoutRegistration = [];
  const loanSummaries = [];
  const matchedRegistrationKeys = new Set();
  const filingConflictNotes = new Map(); // recordKey -> note text

  for (const rep of repayments) {
    const key = buildLoanKey(rep.lender, rep.amountInr);
    const matchingRegs = regsByKey.get(key) ?? [];

    if (matchingRegs.length === 0) {
      repaymentsWithoutRegistration.push({
        repaymentId: rep.id,
        repaymentRecordKey: rep.recordKey,
        lender: rep.lender,
        amountInr: rep.amountInr,
        repaidDate: rep.isoDate,
      });

      loanSummaries.push({
        lender: rep.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr,
        status: 'repayment_only_in_dataset',
        registeredId: null,
        registeredDate: null,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
      continue;
    }

    // Earliest valid registration for this lender + amount
    const earliestReg =
      matchingRegs.find((r) => r.dateValid) ?? matchingRegs[0];
    matchedRegistrationKeys.add(earliestReg.recordKey);

    if (rep.dateValid && earliestReg.dateValid && rep.isoDate < earliestReg.isoDate) {
      dateConflicts.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        registeredId: earliestReg.id,
        registeredRecordKey: earliestReg.recordKey,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidRecordKey: rep.recordKey,
        repaidDate: rep.isoDate,
      });

      filingConflictNotes.set(
        rep.recordKey,
        `Date conflict with ${earliestReg.id}: recorded repayment (${formatDate(
          rep.isoDate
        )}) is earlier than recorded registration (${formatDate(
          earliestReg.isoDate
        )}). Actual repayment date cannot be confirmed from this dataset.`
      );
      filingConflictNotes.set(
        earliestReg.recordKey,
        `Date conflict with ${rep.id}: matching repayment is recorded on ${formatDate(
          rep.isoDate
        )}, before this registration date.`
      );

      loanSummaries.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        status: 'date_conflict',
        registeredId: earliestReg.id,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
    } else {
      loanSummaries.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        status: 'repaid_per_filings',
        registeredId: earliestReg.id,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
    }
  }

  for (const reg of registrations) {
    if (matchedRegistrationKeys.has(reg.recordKey)) continue;
    loanSummaries.push({
      lender: reg.lender ?? 'Unspecified lender',
      amountInr: reg.amountInr,
      status: 'no_repayment_in_dataset',
      registeredId: reg.id,
      registeredDate: reg.isoDate,
      repaidId: null,
      repaidDate: null,
    });
  }

  return {
    registrations,
    repayments,
    loanSummaries,
    dateConflicts,
    repaymentsWithoutRegistration,
    filingConflictNotes,
    hasDateConflict: dateConflicts.length > 0,
  };
}

/**
 * Main Layer 3 entry point.
 *
 * @param {object} normalized - Output from normalizeDataset()
 * @param {Array<{ code: string, message: string }>} [validationWarnings=[]] - Optional Layer 1 warnings
 * @param {{ thresholds?: Partial<typeof ANALYSIS_THRESHOLDS> }} [options={}]
 */
export function analyzeDataset(normalized, validationWarnings = [], options = {}) {
  const thresholds = {
    ...ANALYSIS_THRESHOLDS,
    ...(options.thresholds ?? {}),
  };

  const filings = normalized?.filings ?? [];
  const activeAccounts = normalized?.activeAccounts ?? [];
  const metadata = normalized?.metadata ?? {
    duplicatesRemoved: [],
    duplicateIdConflicts: [],
    revisions: [],
    nonStandardDates: [],
    invalidDates: [],
    invalidFinancialYears: [],
    unknownUnits: [],
    outOfOrderFilings: [],
    accountUnitsUsed: [],
  };

  // Deduplicated issue collector so no finding is ever counted twice
  const issues = [];
  const seenIssueKeys = new Set();

  function addIssue({ category, code, dedupeKey = '', title, filingIds = [], whatWeFound, whyItMatters, howHandled }) {
    const key = `${category}::${code}::${dedupeKey}`;
    if (seenIssueKeys.has(key)) return;
    seenIssueKeys.add(key);

    issues.push({
      id: `${code}${dedupeKey ? `-${dedupeKey}` : ''}`,
      category, // 'verify' | 'gaps' | 'cleaned'
      code,
      title,
      filingIds: Array.from(new Set(filingIds.filter(Boolean))),
      whatWeFound,
      whyItMatters,
      howHandled,
    });
  }

  // ---------------------------------------------------------------------------
  // 1. Build consecutive financial series (with explicit missing-year slots)
  // ---------------------------------------------------------------------------
  const validFyAccounts = activeAccounts.filter(
    (a) => a.financialYearStatus === 'valid' && a.financialYearStart !== null
  );

  const accountByStartYear = new Map();
  for (const acc of validFyAccounts) {
    accountByStartYear.set(acc.financialYearStart, acc);
  }

  const revisionByFy = new Map();
  for (const rev of metadata.revisions) {
    revisionByFy.set(rev.financialYear, rev);
  }

  const financialSeries = [];
  const missingAccountsYears = [];

  if (validFyAccounts.length > 0) {
    const minStartYear = validFyAccounts[0].financialYearStart;
    const maxStartYear = validFyAccounts[validFyAccounts.length - 1].financialYearStart;

    for (let yr = minStartYear; yr <= maxStartYear; yr += 1) {
      const fy = startYearToFyLabel(yr);
      const acc = accountByStartYear.get(yr);

      if (!acc) {
        missingAccountsYears.push(fy);
        financialSeries.push({
          financialYear: fy,
          startYear: yr,
          isMissing: true,
          filingId: null,
          recordKey: null,
          filedDate: null,
          rawUnit: null,
          rawRevenue: null,
          rawProfit: null,
          revenueInr: null,
          profitInr: null,
          profitMarginPct: null,
          yoyRevenuePct: null,
          yoyProfitPct: null,
          profitTransition: null,
          yoySuppressedReason: null,
          isRevised: false,
          revision: null,
          hasScaleAnomaly: false,
          scaleAnomalyDetails: null,
          priorYearHasAnomaly: false,
        });
      } else {
        const revision = revisionByFy.get(fy) ?? null;
        financialSeries.push({
          financialYear: fy,
          startYear: yr,
          isMissing: false,
          filingId: acc.id,
          recordKey: acc.recordKey,
          filedDate: acc.isoDate,
          rawUnit: acc.rawUnit,
          rawRevenue: acc.rawRevenue,
          rawProfit: acc.rawProfit,
          revenueInr: acc.revenueInr,
          profitInr: acc.profitInr,
          profitMarginPct: computeProfitMarginPct(acc.revenueInr, acc.profitInr),
          yoyRevenuePct: null,
          yoyProfitPct: null,
          profitTransition: null,
          yoySuppressedReason: null,
          isRevised: Boolean(revision),
          revision,
          hasScaleAnomaly: false,
          scaleAnomalyDetails: null,
          priorYearHasAnomaly: false,
        });
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Detect sharp single-year scale anomalies (e.g., S1239) WITHOUT changing values
  // ---------------------------------------------------------------------------
  const scaleAnomalies = [];

  for (let i = 1; i < financialSeries.length - 1; i += 1) {
    const prev = financialSeries[i - 1];
    const curr = financialSeries[i];
    const next = financialSeries[i + 1];

    if (prev.isMissing || curr.isMissing || next.isMissing) continue;
    if (
      prev.revenueInr === null ||
      curr.revenueInr === null ||
      next.revenueInr === null
    ) {
      continue;
    }
    if (prev.revenueInr <= 0 || curr.revenueInr <= 0 || next.revenueInr <= 0) {
      continue;
    }

    const dropRatio = (prev.revenueInr - curr.revenueInr) / prev.revenueInr;
    const reboundMultiple = next.revenueInr / curr.revenueInr;

    if (
      dropRatio >= thresholds.SCALE_DROP_MIN_RATIO &&
      reboundMultiple >= thresholds.SCALE_REBOUND_MIN_MULTIPLE
    ) {
      const marginDiffPrev =
        curr.profitMarginPct !== null && prev.profitMarginPct !== null
          ? Math.abs(curr.profitMarginPct - prev.profitMarginPct)
          : null;
      const marginDiffNext =
        curr.profitMarginPct !== null && next.profitMarginPct !== null
          ? Math.abs(curr.profitMarginPct - next.profitMarginPct)
          : null;

      const marginRemainedSimilar =
        marginDiffPrev !== null &&
        marginDiffNext !== null &&
        marginDiffPrev <= thresholds.MARGIN_SIMILARITY_MAX_PP &&
        marginDiffNext <= thresholds.MARGIN_SIMILARITY_MAX_PP;

      const details = {
        filingId: curr.filingId,
        financialYear: curr.financialYear,
        reportedUnit: curr.rawUnit,
        reportedRevenueInr: curr.revenueInr,
        reportedProfitInr: curr.profitInr,
        prevFinancialYear: prev.financialYear,
        prevRevenueInr: prev.revenueInr,
        nextFinancialYear: next.financialYear,
        nextRevenueInr: next.revenueInr,
        dropPct: dropRatio * 100,
        reboundMultiple,
        marginPct: curr.profitMarginPct,
        prevMarginPct: prev.profitMarginPct,
        nextMarginPct: next.profitMarginPct,
        marginRemainedSimilar,
      };

      curr.hasScaleAnomaly = true;
      curr.scaleAnomalyDetails = details;
      scaleAnomalies.push(details);

      const marginNote = marginRemainedSimilar
        ? ` Profit margin stayed consistent (${formatPercent(
            curr.profitMarginPct
          )} vs. ${formatPercent(prev.profitMarginPct)} in ${
            prev.financialYear
          } and ${formatPercent(next.profitMarginPct)} in ${
            next.financialYear
          }), which is consistent with a possible unit-label discrepancy (for example, values entered in a different unit than "${
            curr.rawUnit
          }"), though the actual unit cannot be confirmed from this dataset alone.`
        : '';

      addIssue({
        category: 'verify',
        code: 'SCALE_ANOMALY',
        dedupeKey: curr.filingId,
        title: `Unusual single-year revenue drop in FY ${curr.financialYear}`,
        filingIds: [curr.filingId],
        whatWeFound: `Filing ${curr.filingId} reports FY ${
          curr.financialYear
        } revenue as ${formatInr(curr.revenueInr, 'lakhs')} (unit: "${
          curr.rawUnit
        }")—a ${formatPercent(dropRatio * 100)} drop from ${formatInr(
          prev.revenueInr,
          'crores'
        )} in FY ${prev.financialYear}, followed by a ${reboundMultiple.toFixed(
          0
        )}× jump to ${formatInr(next.revenueInr, 'crores')} in FY ${
          next.financialYear
        }.${marginNote}`,
        whyItMatters:
          'A sharp one-year drop of this size can distort charts, growth rates, and multi-year comparisons if not verified against the original statutory filing.',
        howHandled: `Kept the as-filed figure (${formatInr(
          curr.revenueInr,
          'lakhs'
        )}) unchanged without assuming a different unit, flagged FY ${
          curr.financialYear
        } on the chart and timeline, and omitted the FY ${
          next.financialYear
        } headline YoY percentage to avoid showing a misleading spike.`,
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Compute YoY revenue & profit changes (skipping across gaps and anomalies)
  // ---------------------------------------------------------------------------
  for (let i = 1; i < financialSeries.length; i += 1) {
    const prev = financialSeries[i - 1];
    const curr = financialSeries[i];

    if (curr.isMissing) continue;

    if (prev.isMissing) {
      curr.yoySuppressedReason = `Prior year (${prev.financialYear}) is not present in this dataset.`;
      continue;
    }

    if (prev.hasScaleAnomaly) {
      curr.priorYearHasAnomaly = true;
      curr.yoySuppressedReason = `Prior year (${prev.financialYear}, ${prev.filingId}) has a flagged scale anomaly, so YoY percentage change is omitted to avoid a misleading figure.`;
      continue;
    }

    if (
      prev.revenueInr !== null &&
      curr.revenueInr !== null &&
      prev.revenueInr > 0
    ) {
      curr.yoyRevenuePct =
        ((curr.revenueInr - prev.revenueInr) / prev.revenueInr) * 100;
    }

    if (prev.profitInr !== null && curr.profitInr !== null) {
      if (prev.profitInr <= 0 && curr.profitInr > 0) {
        curr.profitTransition = 'loss_to_profit';
      } else if (prev.profitInr > 0 && curr.profitInr < 0) {
        curr.profitTransition = 'profit_to_loss';
      } else if (prev.profitInr <= 0 && curr.profitInr <= 0) {
        curr.profitTransition = 'continued_loss';
      } else if (prev.profitInr > 0 && curr.profitInr >= 0) {
        curr.yoyProfitPct =
          ((curr.profitInr - prev.profitInr) / prev.profitInr) * 100;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Analyze Loans (conflicts -> verify; missing registration -> gaps, neutral)
  // ---------------------------------------------------------------------------
  const loans = analyzeLoans(filings);

  for (const conflict of loans.dateConflicts) {
    addIssue({
      category: 'verify',
      code: 'LOAN_DATE_CONFLICT',
      dedupeKey: `${conflict.registeredId}-${conflict.repaidId}`,
      title: `Loan repayment date precedes registration date (${conflict.lender})`,
      filingIds: [conflict.registeredId, conflict.repaidId],
      whatWeFound: `Filing ${conflict.repaidId} records repayment of a ${formatInrExact(
        conflict.amountInr
      )} loan from ${conflict.lender} on ${formatDate(
        conflict.repaidDate
      )}, which is earlier than the registration date of ${formatDate(
        conflict.registeredDate
      )} in ${conflict.registeredId}.`,
      whyItMatters:
        'Because the recorded dates conflict, the actual repayment date and current loan status cannot be confirmed from this dataset alone.',
      howHandled:
        'Kept both recorded dates untouched without guessing a replacement date, flagged the conflict on the summary card and timeline, and avoided marking the loan as confirmed repaid.',
    });
  }

  for (const unmatched of loans.repaymentsWithoutRegistration) {
    addIssue({
      category: 'gaps',
      code: 'LOAN_REGISTRATION_NOT_IN_DATASET',
      dedupeKey: unmatched.repaymentId,
      title: 'Loan registration record not present in dataset',
      filingIds: [unmatched.repaymentId],
      whatWeFound: `Filing ${unmatched.repaymentId} records a loan repayment${
        unmatched.lender ? ` to ${unmatched.lender}` : ''
      }${
        unmatched.amountInr !== null
          ? ` (${formatInrExact(unmatched.amountInr)})`
          : ''
      } on ${formatDate(
        unmatched.repaidDate
      )}, but no matching loan registration entry is included in this dataset.`,
      whyItMatters:
        'Without the registration entry in this extract, the original borrowing date cannot be shown alongside the repayment.',
      howHandled:
        'Displayed the repayment as recorded and noted that the corresponding registration record is not present in this dataset.',
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Missing Accounts & Annual Return years (strictly neutral phrasing -> gaps)
  // ---------------------------------------------------------------------------
  if (missingAccountsYears.length > 0) {
    addIssue({
      category: 'gaps',
      code: 'MISSING_ACCOUNTS_YEARS',
      title: `Accounts not present in dataset for ${missingAccountsYears.length} financial ${
        missingAccountsYears.length === 1 ? 'year' : 'years'
      }`,
      filingIds: [],
      whatWeFound: `Accounts for FY ${missingAccountsYears.join(
        ', FY '
      )} are not present in this dataset.`,
      whyItMatters:
        'Financial performance during missing years cannot be observed from this dataset, and year-over-year comparisons cannot span across an unobserved gap.',
      howHandled:
        'Kept missing year(s) visible as blank "Not in dataset" slots on the chart and timeline instead of skipping them, and omitted YoY calculations across the gap.',
    });
  }

  const incorporationFiling =
    filings.find((f) => f.form.toLowerCase() === 'incorporation') ?? null;

  const annualReturnFilings = filings.filter(
    (f) => f.form.toLowerCase() === 'annual return'
  );
  const annualReturnYearsPresent = new Set(
    annualReturnFilings
      .filter((f) => f.financialYearStatus === 'valid' && f.financialYear)
      .map((f) => f.financialYear)
  );

  // Determine operating span for Annual Returns (from earliest Incorporation/Accounts FY to latest Accounts FY)
  const spanCandidateStartYears = [];
  if (incorporationFiling?.derivedFinancialYear) {
    const incStart = parseStartYearFromFy(incorporationFiling.derivedFinancialYear);
    if (incStart !== null) spanCandidateStartYears.push(incStart);
  }
  for (const acc of validFyAccounts) {
    spanCandidateStartYears.push(acc.financialYearStart);
  }

  const missingAnnualReturnYears = [];
  if (spanCandidateStartYears.length > 0) {
    const minSpan = Math.min(...spanCandidateStartYears);
    const maxSpan = Math.max(...spanCandidateStartYears);
    for (let yr = minSpan; yr <= maxSpan; yr += 1) {
      const fy = startYearToFyLabel(yr);
      if (!annualReturnYearsPresent.has(fy)) {
        missingAnnualReturnYears.push(fy);
      }
    }
  }

  if (missingAnnualReturnYears.length > 0 && validFyAccounts.length > 0) {
    const presentIds = annualReturnFilings.map((f) => f.id);
    addIssue({
      category: 'gaps',
      code: 'MISSING_ANNUAL_RETURN_YEARS',
      title: `Annual return not present in dataset for ${missingAnnualReturnYears.length} ${
        missingAnnualReturnYears.length === 1 ? 'year' : 'years'
      }`,
      filingIds: presentIds,
      whatWeFound: `This dataset includes Annual return records for ${
        annualReturnYearsPresent.size
      } financial ${
        annualReturnYearsPresent.size === 1 ? 'year' : 'years'
      } (${
        annualReturnYearsPresent.size > 0
          ? Array.from(annualReturnYearsPresent).sort().join(', ')
          : 'none'
      }), and does not include Annual return entries for FY ${missingAnnualReturnYears.join(
        ', FY '
      )}.`,
      whyItMatters:
        'Shareholder count changes during years without an Annual return in this dataset cannot be pinpointed to a specific year. Absence here only means the records are not in this dataset, not that the company did not file them.',
      howHandled:
        'Displayed shareholder counts only for years where an Annual return is present in the dataset and labelled absent years neutrally as "Not in dataset".',
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Auto-cleaned items from Layer 2 metadata (with zero double-counting)
  // ---------------------------------------------------------------------------
  const duplicateHandledRecordKeys = new Set();

  for (const dup of metadata.duplicatesRemoved) {
    duplicateHandledRecordKeys.add(dup.recordKey);
    const keptRecord = filings.find((f) => f.recordKey === dup.recordKey);
    if (keptRecord) {
      for (const merged of keptRecord.mergedDuplicates) {
        duplicateHandledRecordKeys.add(merged.recordKey);
      }
    }

    const variantNote =
      dup.rawDateVariants.length > 1
        ? ` using different date formats (${dup.rawDateVariants.join(' and ')})`
        : '';

    addIssue({
      category: 'cleaned',
      code: 'EXACT_DUPLICATE_MERGED',
      dedupeKey: dup.id,
      title: `Exact duplicate filing merged (${dup.id})`,
      filingIds: [dup.id],
      whatWeFound: `Filing ${dup.id} (${dup.form}${
        dup.financialYear ? `, FY ${dup.financialYear}` : ''
      }) appeared ${dup.totalOccurrences} times with identical figures${variantNote}.`,
      whyItMatters:
        'Counting the same filing twice would duplicate entries on the timeline and audit table.',
      howHandled: `Merged into a single record standardized to ISO date ${dup.isoDate} while logging the removed duplicate.`,
    });
  }

  // Only emit standalone non-standard date issues for filings NOT already reported as duplicates
  const standaloneNonStandardDates = metadata.nonStandardDates.filter(
    (entry) => !duplicateHandledRecordKeys.has(entry.recordKey)
  );
  if (standaloneNonStandardDates.length > 0) {
    addIssue({
      category: 'cleaned',
      code: 'NON_STANDARD_DATE_FORMAT',
      title: `Non-standard date format standardized (${standaloneNonStandardDates.length} ${
        standaloneNonStandardDates.length === 1 ? 'filing' : 'filings'
      })`,
      filingIds: standaloneNonStandardDates.map((d) => d.id),
      whatWeFound: `${standaloneNonStandardDates
        .map((d) => `${d.id} ("${d.rawFiled}")`)
        .join(', ')} used DD/MM/YYYY instead of YYYY-MM-DD.`,
      whyItMatters:
        'Mixed date formats can break chronological sorting if compared as raw text.',
      howHandled:
        'Parsed and standardized all dates to YYYY-MM-DD while preserving the original raw date in the audit table.',
    });
  }

  for (const rev of metadata.revisions) {
    const revDeltaText =
      rev.revenueDeltaInr !== null
        ? `revenue ${formatSignedInr(rev.revenueDeltaInr, 'lakhs')}`
        : null;
    const profDeltaText =
      rev.profitDeltaInr !== null
        ? `profit ${formatSignedInr(rev.profitDeltaInr, 'lakhs')}`
        : null;
    const deltaSummary = [revDeltaText, profDeltaText].filter(Boolean).join(', ');

    addIssue({
      category: 'cleaned',
      code: 'REVISED_ACCOUNTS',
      dedupeKey: `${rev.financialYear}-${rev.revisedId}`,
      title: `Revised Accounts for FY ${rev.financialYear} (${rev.originalId} → ${rev.revisedId})`,
      filingIds: [...rev.supersededFilings.map((f) => f.id), rev.revisedId],
      whatWeFound: `FY ${rev.financialYear} has ${
        rev.revisionCount + 1
      } Accounts filings. ${rev.revisedId} (filed ${formatDate(
        rev.revisedFiled
      )}${rev.note ? `, note: "${rev.note}"` : ''}) updates earlier filing ${
        rev.originalId
      } (${deltaSummary || 'updated figures'}).`,
      whyItMatters:
        'Using the superseded filing instead of the revision would show outdated financials.',
      howHandled: `Used ${rev.revisedId} as the primary FY ${rev.financialYear} figure on charts and cards while keeping superseded filing(s) visible on the timeline and audit table.`,
    });
  }

  if (metadata.accountUnitsUsed.length > 1) {
    const accountsWithUnits = filings.filter(
      (f) => f.form.toLowerCase() === 'accounts' && f.unitValid && f.rawUnit
    );
    addIssue({
      category: 'cleaned',
      code: 'MIXED_CURRENCY_UNITS',
      title: `Mixed currency units across Accounts (${metadata.accountUnitsUsed.join(', ')})`,
      filingIds: accountsWithUnits.map((f) => f.id),
      whatWeFound: `Accounts filings mix multiple currency units (${metadata.accountUnitsUsed.join(
        ', '
      )}), while event filings store raw rupee fields (*_inr).`,
      whyItMatters:
        'Comparing or plotting raw figures without unit conversion would mix rupees, lakhs, and crores on the same scale.',
      howHandled:
        'Normalized every monetary value internally to base rupees and converted consistently to the selected display unit (₹ Lakhs or ₹ Crores), while preserving original units in the audit table.',
    });
  }

  if (metadata.outOfOrderFilings.length > 0) {
    addIssue({
      category: 'cleaned',
      code: 'OUT_OF_ORDER_SEQUENCE',
      title: `Input filings were not in chronological order (${metadata.outOfOrderFilings.length} ${
        metadata.outOfOrderFilings.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.outOfOrderFilings.map((o) => o.id),
      whatWeFound: `Filing(s) ${metadata.outOfOrderFilings
        .map((o) => `${o.id} (${formatDate(o.isoDate)})`)
        .join(', ')} appeared after later-dated entries in the raw JSON array.`,
      whyItMatters:
        'Displaying raw array order directly would scramble the year-by-year story.',
      howHandled:
        'Sorted filings chronologically by parsed date for display without modifying any recorded dates.',
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Filing-date cycle observation (purely observational, zero legal claims)
  // ---------------------------------------------------------------------------
  const filingCycleSamples = [];
  for (const row of financialSeries) {
    if (row.isMissing) continue;
    // For revised years, measure from the initial Accounts filing date so a later revision isn't misread
    const initialDate = row.revision?.originalFiled ?? row.filedDate;
    const initialId = row.revision?.originalId ?? row.filingId;
    const days = daysAfterFinancialYearEnd(row.startYear, initialDate);
    if (days !== null) {
      filingCycleSamples.push({
        financialYear: row.financialYear,
        filingId: initialId,
        filedDate: initialDate,
        daysAfterFyEnd: days,
      });
    }
  }

  if (filingCycleSamples.length >= thresholds.MIN_YEARS_FOR_FILING_CYCLE_CHECK) {
    const medianDays = computeMedian(
      filingCycleSamples.map((s) => s.daysAfterFyEnd)
    );

    for (const sample of filingCycleSamples) {
      if (
        medianDays !== null &&
        sample.daysAfterFyEnd - medianDays > thresholds.FILING_CYCLE_OUTLIER_DAYS
      ) {
        addIssue({
          category: 'cleaned',
          code: 'FILING_DATE_CYCLE_OBSERVATION',
          dedupeKey: sample.filingId,
          title: `Accounts for FY ${sample.financialYear} filed later in the cycle (${sample.filingId})`,
          filingIds: [sample.filingId],
          whatWeFound: `Filing ${sample.filingId} for FY ${
            sample.financialYear
          } is dated ${formatDate(sample.filedDate)} (${
            sample.daysAfterFyEnd
          } days after FY-end), compared with a median of ~${Math.round(
            medianDays
          )} days across the other Accounts filings in this dataset.`,
          whyItMatters:
            'A noticeably different filing date is useful context for readers reviewing the company timeline, though this dataset alone does not indicate whether statutory extensions or other factors applied.',
          howHandled:
            'Noted strictly as a filing-date observation without making any compliance or legal claim.',
        });
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Surface upstream structural issues from Layer 2 & Layer 1 (no duplicates)
  // ---------------------------------------------------------------------------
  for (const conflict of metadata.duplicateIdConflicts) {
    addIssue({
      category: 'verify',
      code: 'DUPLICATE_ID_CONFLICT',
      dedupeKey: conflict.id,
      title: `Different records share the same filing ID (${conflict.id})`,
      filingIds: [conflict.id],
      whatWeFound: `${conflict.count} non-identical records share filing ID ${conflict.id}.`,
      whyItMatters:
        'Because the figures or details differ, these records cannot be merged automatically without risking data loss.',
      howHandled:
        'Kept all records separate with unique internal keys and flagged them for manual review.',
    });
  }

  if (metadata.invalidDates.length > 0) {
    addIssue({
      category: 'verify',
      code: 'INVALID_FILING_DATE',
      title: `Unparseable filing date (${metadata.invalidDates.length} ${
        metadata.invalidDates.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.invalidDates.map((d) => d.id),
      whatWeFound: `Filing(s) ${metadata.invalidDates
        .map((d) => `${d.id} ("${d.rawFiled ?? 'empty'}")`)
        .join(', ')} could not be parsed as a valid YYYY-MM-DD or DD/MM/YYYY date.`,
      whyItMatters:
        'Records without a valid date cannot be reliably placed in chronological order.',
      howHandled:
        'Preserved the raw date text without inventing a date and separated undated entries where necessary.',
    });
  }

  if (metadata.invalidFinancialYears.length > 0) {
    addIssue({
      category: 'verify',
      code: 'INVALID_FINANCIAL_YEAR',
      title: `Invalid financial year format (${metadata.invalidFinancialYears.length} ${
        metadata.invalidFinancialYears.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.invalidFinancialYears.map((f) => f.id),
      whatWeFound: `Filing(s) ${metadata.invalidFinancialYears
        .map((f) => `${f.id} ("${String(f.rawFinancialYear)}")`)
        .join(', ')} do not match a consecutive YYYY-YY financial year.`,
      whyItMatters:
        'Malformed financial years cannot be safely plotted on the year-by-year financial chart.',
      howHandled:
        'Preserved the raw value without guessing a financial year and kept the record visible in the audit table.',
    });
  }

  if (metadata.unknownUnits.length > 0) {
    addIssue({
      category: 'verify',
      code: 'UNKNOWN_CURRENCY_UNIT',
      title: `Unrecognized currency unit (${metadata.unknownUnits.length} ${
        metadata.unknownUnits.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.unknownUnits.map((u) => u.id),
      whatWeFound: `Filing(s) ${metadata.unknownUnits
        .map((u) => `${u.id} ("${u.rawUnit ?? 'missing'}")`)
        .join(', ')} do not specify a recognized unit (rupees, lakhs, or crores).`,
      whyItMatters:
        'Figures with an unrecognized unit cannot be converted reliably to rupees.',
      howHandled:
        'Left normalized rupee values blank rather than guessing the unit and kept raw values in the audit table.',
    });
  }

  // Group remaining Layer 1 warnings by code (skipping codes already emitted from Layer 2)
  const LAYER2_COVERED_CODES = new Set(['INVALID_FINANCIAL_YEAR']);
  const VERIFY_WARNING_CODES = new Set([
    'INVALID_FILING_ENTRY',
    'INCOMPLETE_FILING_ENTRY',
    'INVALID_FILING_FIELD',
    'MISSING_FINANCIAL_YEAR',
    'MISSING_FINANCIAL_FIELD',
    'INVALID_NUMERIC_FIELD',
    'INVALID_DIRECTORS_FIELD',
  ]);

  const groupedValidationWarnings = new Map();
  for (const w of validationWarnings) {
    if (!w?.code || LAYER2_COVERED_CODES.has(w.code)) continue;
    if (!groupedValidationWarnings.has(w.code)) {
      groupedValidationWarnings.set(w.code, []);
    }
    groupedValidationWarnings.get(w.code).push(w.message);
  }

  for (const [code, messages] of groupedValidationWarnings.entries()) {
    const category = VERIFY_WARNING_CODES.has(code) ? 'verify' : 'cleaned';
    const preview =
      messages.length <= 2
        ? messages.join(' ')
        : `${messages.slice(0, 2).join(' ')} (+${messages.length - 2} more)`;

    addIssue({
      category,
      code: `INPUT_${code}`,
      title: `Input validation note: ${code.toLowerCase().replace(/_/g, ' ')}`,
      filingIds: [],
      whatWeFound: preview,
      whyItMatters:
        category === 'verify'
          ? 'Incomplete or malformed fields may affect completeness of the financial summary.'
          : 'Noted during initial JSON validation.',
      howHandled:
        'Preserved valid data without crashing or inventing missing values.',
    });
  }

  // ---------------------------------------------------------------------------
  // 9. Build chronological year-by-year timeline + unassigned bucket
  // ---------------------------------------------------------------------------
  const seriesByFy = new Map(financialSeries.map((row) => [row.financialYear, row]));
  const timelineYearMap = new Map(); // startYear -> bucket

  function ensureTimelineBucket(fy, startYear) {
    if (!timelineYearMap.has(startYear)) {
      timelineYearMap.set(startYear, {
        financialYear: fy,
        startYear,
        accounts: seriesByFy.get(fy) ?? null,
        supersededAccounts: [],
        annualReturns: [],
        events: [],
      });
    }
    return timelineYearMap.get(startYear);
  }

  for (const row of financialSeries) {
    ensureTimelineBucket(row.financialYear, row.startYear);
  }

  const unassignedFilings = [];

  for (const record of filings) {
    const form = record.form.toLowerCase();
    const targetFy = record.financialYear ?? record.derivedFinancialYear;
    const startYear = parseStartYearFromFy(targetFy);

    if (!targetFy || startYear === null) {
      unassignedFilings.push(record);
      continue;
    }

    const bucket = ensureTimelineBucket(targetFy, startYear);

    if (form === 'accounts') {
      if (record.isSuperseded) {
        bucket.supersededAccounts.push(record);
      }
      // Active account is already attached via bucket.accounts
    } else if (form === 'annual return') {
      bucket.annualReturns.push(record);
    } else {
      bucket.events.push({
        id: record.id,
        recordKey: record.recordKey,
        form: record.form,
        isoDate: record.isoDate,
        rawFiled: record.rawFiled,
        capitalInr: record.capitalInr,
        raisedInr: record.raisedInr,
        amountInr: record.amountInr,
        shares: record.shares,
        lender: record.lender,
        name: record.name,
        directors: record.directors,
        conflictNote: loans.filingConflictNotes.get(record.recordKey) ?? null,
      });
    }
  }

  const timeline = Array.from(timelineYearMap.values()).sort(
    (a, b) => a.startYear - b.startYear
  );

  // ---------------------------------------------------------------------------
  // 10. Build company summary, capital, directors, shareholders & story points
  // ---------------------------------------------------------------------------
  const directors = analyzeDirectors(filings);

  const shareAllotments = filings.filter(
    (f) => f.form.toLowerCase() === 'share allotment'
  );
  const totalEquityRaisedInr = shareAllotments.reduce(
    (sum, f) => sum + (f.raisedInr ?? 0),
    0
  );
  const totalSharesAllotted = shareAllotments.reduce(
    (sum, f) => sum + (f.shares ?? 0),
    0
  );

  const shareholderHistory = annualReturnFilings
    .filter((f) => f.financialYear && f.shareholders !== null)
    .sort((a, b) => (a.financialYearStart ?? 0) - (b.financialYearStart ?? 0))
    .map((f) => ({
      financialYear: f.financialYear,
      shareholders: f.shareholders,
      filingId: f.id,
      filedDate: f.isoDate,
    }));

  const nonMissingSeries = financialSeries.filter((row) => !row.isMissing);
  const latestAccounts =
    nonMissingSeries.length > 0
      ? nonMissingSeries[nonMissingSeries.length - 1]
      : null;
  const earliestAccounts =
    nonMissingSeries.length > 0 ? nonMissingSeries[0] : null;

  const issueCounts = {
    total: issues.length,
    verify: issues.filter((i) => i.category === 'verify').length,
    gaps: issues.filter((i) => i.category === 'gaps').length,
    cleaned: issues.filter((i) => i.category === 'cleaned').length,
  };

  // Plain-English factual story points (strictly grounded in available records)
  const storyPoints = [];

  if (incorporationFiling) {
    const capText =
      incorporationFiling.capitalInr !== null
        ? ` with ${formatInrExact(incorporationFiling.capitalInr)} initial capital`
        : '';
    const foundersText =
      directors.initial.length > 0
        ? ` by ${directors.initial.join(' and ')}`
        : '';
    storyPoints.push(
      `Incorporated on ${formatDate(
        incorporationFiling.isoDate,
        incorporationFiling.rawFiled
      )}${foundersText}${capText} (${incorporationFiling.id}).`
    );
  }

  if (latestAccounts && earliestAccounts) {
    if (latestAccounts.financialYear === earliestAccounts.financialYear) {
      storyPoints.push(
        `Reported ${formatInr(latestAccounts.revenueInr, 'lakhs')} revenue and ${formatInr(
          latestAccounts.profitInr,
          'lakhs'
        )} profit in FY ${latestAccounts.financialYear} (${latestAccounts.filingId}).`
      );
    } else {
      const marginText =
        latestAccounts.profitMarginPct !== null
          ? ` (${formatPercent(latestAccounts.profitMarginPct)} margin)`
          : '';
      storyPoints.push(
        `Across available accounts from FY ${earliestAccounts.financialYear} to FY ${
          latestAccounts.financialYear
        }, reported revenue grew from ${formatInr(
          earliestAccounts.revenueInr,
          'lakhs'
        )} to ${formatInr(latestAccounts.revenueInr, 'crores')}, with FY ${
          latestAccounts.financialYear
        } profit of ${formatInr(latestAccounts.profitInr, 'crores')}${marginText} (${
          latestAccounts.filingId
        }).`
      );
    }
  }

  if (totalEquityRaisedInr > 0 || loans.loanSummaries.length > 0) {
    const parts = [];
    if (totalEquityRaisedInr > 0) {
      parts.push(
        `raised ${formatInr(totalEquityRaisedInr, 'lakhs')} via share allotment`
      );
    }
    if (loans.loanSummaries.length > 0) {
      const loanText = loans.hasDateConflict
        ? `recorded ${loans.loanSummaries.length} bank loan entry with a registration/repayment date conflict`
        : `recorded ${loans.loanSummaries.length} loan ${
            loans.loanSummaries.length === 1 ? 'entry' : 'entries'
          }`;
      parts.push(loanText);
    }
    storyPoints.push(`Financing records show the company ${parts.join(' and ')}.`);
  }

  if (issueCounts.total > 0) {
    storyPoints.push(
      `This dataset has ${issueCounts.total} flagged data ${
        issueCounts.total === 1 ? 'item' : 'items'
      } (${issueCounts.verify} to verify, ${issueCounts.gaps} dataset ${
        issueCounts.gaps === 1 ? 'gap' : 'gaps'
      }, ${issueCounts.cleaned} cleaned/observed).`
    );
  }

  const summary = {
    company: normalized?.company ?? 'Unnamed Company',
    note: normalized?.note ?? null,
    rawFilingCount: normalized?.rawFilingCount ?? filings.length,
    uniqueFilingCount: filings.length,
    incorporation: incorporationFiling
      ? {
          filingId: incorporationFiling.id,
          date: incorporationFiling.isoDate,
          capitalInr: incorporationFiling.capitalInr,
        }
      : null,
    latestAccounts,
    earliestAccounts,
    capital: {
      initialCapitalInr: incorporationFiling?.capitalInr ?? null,
      totalEquityRaisedInr,
      totalSharesAllotted,
      shareAllotmentCount: shareAllotments.length,
    },
    loans,
    directors,
    shareholderHistory,
    missingAccountsYears,
    missingAnnualReturnYears,
    scaleAnomalies,
    issueCounts,
    storyPoints,
  };

  return {
    summary,
    financialSeries,
    timeline,
    unassignedFilings,
    issues,
  };
}
