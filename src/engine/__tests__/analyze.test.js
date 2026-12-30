import { describe, it, expect } from 'vitest';
import { analyzeDataset, ANALYSIS_THRESHOLDS } from '../analyze';
import { normalizeDataset } from '../normalize';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

function runFullPipeline(input, options) {
  const validated = validateFilingsInput(input);
  const normalized = normalizeDataset(validated.data);
  return analyzeDataset(normalized, validated.warnings, options);
}

describe('analyzeDataset on original filings.json', () => {
  const result = runFullPipeline(sampleFilings);

  it('reports exact deduplicated issue counts across verify, gaps, and cleaned', () => {
    const { issueCounts } = result.summary;
    expect(issueCounts.verify).toBe(2);
    expect(issueCounts.gaps).toBe(2);
    expect(issueCounts.cleaned).toBe(5);
    expect(issueCounts.total).toBe(9);
    expect(issueCounts.total).toBe(
      issueCounts.verify + issueCounts.gaps + issueCounts.cleaned
    );

    // Every issue has a unique ID (no double-counting)
    const ids = result.issues.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);

    // S1081 DD/MM/YYYY date is covered inside EXACT_DUPLICATE_MERGED, not double-counted
    expect(
      result.issues.some((i) => i.code === 'NON_STANDARD_DATE_FORMAT')
    ).toBe(false);
  });

  it('flags S1239 scale anomaly strictly as-filed and suppresses FY 2024-25 YoY percentage', () => {
    const fy23 = result.financialSeries.find((r) => r.financialYear === '2023-24');
    const fy24 = result.financialSeries.find((r) => r.financialYear === '2024-25');

    // S1239 stays strictly at as-filed ₹8.91L (891,000 INR)
    expect(fy23.revenueInr).toBe(891000);
    expect(fy23.profitInr).toBe(77000);
    expect(fy23.hasScaleAnomaly).toBe(true);
    expect(fy23.scaleAnomalyDetails.marginRemainedSimilar).toBe(true);

    // FY 2024-25 YoY percentages are suppressed due to anomalous prior year
    expect(fy24.revenueInr).toBe(112460000);
    expect(fy24.priorYearHasAnomaly).toBe(true);
    expect(fy24.yoyRevenuePct).toBeNull();
    expect(fy24.yoyProfitPct).toBeNull();
    expect(fy24.yoySuppressedReason).toMatch(/S1239/);

    const scaleIssue = result.issues.find((i) => i.code === 'SCALE_ANOMALY');
    expect(scaleIssue).toBeDefined();
    expect(scaleIssue.category).toBe('verify');
    expect(scaleIssue.filingIds).toEqual(['S1239']);
    expect(scaleIssue.whatWeFound).toMatch(/cannot be confirmed/i);
  });

  it('flags S1190 vs S1102 loan date conflict without guessing a replacement date', () => {
    const loanIssue = result.issues.find((i) => i.code === 'LOAN_DATE_CONFLICT');
    expect(loanIssue).toBeDefined();
    expect(loanIssue.category).toBe('verify');
    expect(loanIssue.filingIds).toEqual(expect.arrayContaining(['S1102', 'S1190']));
    expect(loanIssue.howHandled).toMatch(/without guessing/i);

    expect(result.summary.loans.hasDateConflict).toBe(true);
    expect(result.summary.loans.loanSummaries).toHaveLength(1);
    expect(result.summary.loans.loanSummaries[0]).toMatchObject({
      lender: 'Sample Bank',
      amountInr: 12000000,
      status: 'date_conflict',
      registeredId: 'S1102',
      repaidId: 'S1190',
      repaidDate: '2019-06-30',
    });

    // Both S1190 and S1102 sit inside FY 2019-20 timeline with inline conflict notes
    const fy19Timeline = result.timeline.find((t) => t.financialYear === '2019-20');
    const s1190Event = fy19Timeline.events.find((e) => e.id === 'S1190');
    const s1102Event = fy19Timeline.events.find((e) => e.id === 'S1102');
    expect(s1190Event.conflictNote).toMatch(/S1102/);
    expect(s1102Event.conflictNote).toMatch(/S1190/);
  });

  it('keeps missing FY 2020-21 as an explicit gap slot and labels missing years neutrally', () => {
    expect(result.financialSeries.map((r) => r.financialYear)).toEqual([
      '2016-17',
      '2017-18',
      '2018-19',
      '2019-20',
      '2020-21',
      '2021-22',
      '2022-23',
      '2023-24',
      '2024-25',
    ]);

    const fy20 = result.financialSeries.find((r) => r.financialYear === '2020-21');
    const fy21 = result.financialSeries.find((r) => r.financialYear === '2021-22');
    expect(fy20.isMissing).toBe(true);
    expect(fy20.revenueInr).toBeNull();
    expect(fy21.yoyRevenuePct).toBeNull();
    expect(fy21.yoySuppressedReason).toMatch(/2020-21/);

    const missingAccIssue = result.issues.find(
      (i) => i.code === 'MISSING_ACCOUNTS_YEARS'
    );
    expect(missingAccIssue.category).toBe('gaps');
    expect(missingAccIssue.whatWeFound).toMatch(/not present in this dataset/i);
    expect(missingAccIssue.whatWeFound).not.toMatch(/non-compliant|not filed/i);

    const missingArIssue = result.issues.find(
      (i) => i.code === 'MISSING_ANNUAL_RETURN_YEARS'
    );
    expect(missingArIssue.category).toBe('gaps');
    expect(result.summary.missingAnnualReturnYears).toEqual([
      '2018-19',
      '2019-20',
      '2020-21',
      '2021-22',
      '2023-24',
      '2024-25',
    ]);
    expect(missingArIssue.whyItMatters).toMatch(/not that the company did not file/i);
  });

  it('notes S1129 filing-date cycle purely as an observation without legal claims and does not misflag revised S1171', () => {
    const cycleIssues = result.issues.filter(
      (i) => i.code === 'FILING_DATE_CYCLE_OBSERVATION'
    );
    expect(cycleIssues).toHaveLength(1);
    expect(cycleIssues[0].category).toBe('cleaned');
    expect(cycleIssues[0].filingIds).toEqual(['S1129']);
    expect(cycleIssues[0].howHandled).toMatch(/without making any compliance or legal claim/i);
    expect(cycleIssues[0].whatWeFound).not.toMatch(/overdue|violation|illegal/i);
  });

  it('tracks directors strictly per available filings without calling anyone a current director', () => {
    const { directors } = result.summary;
    expect(directors.perAvailableFilings).toEqual(['Meera Joshi', 'Farah Khan']);
    expect(directors.initial).toEqual(['Meera Joshi', 'Arvind Rao']);
    expect(directors.departed).toEqual([
      { name: 'Arvind Rao', date: '2020-12-02', filingId: 'S1130' },
    ]);
    expect(directors.lastRecordedChangeDate).toBe('2020-12-02');
    expect(directors.note).not.toMatch(/current director/i);
    expect(directors.note).toMatch(/cannot be confirmed/i);
  });

  it('computes margins, YoY growth, and profit sign transitions accurately', () => {
    const fy17 = result.financialSeries.find((r) => r.financialYear === '2017-18');
    const fy18 = result.financialSeries.find((r) => r.financialYear === '2018-19');
    const fy19 = result.financialSeries.find((r) => r.financialYear === '2019-20');
    const fy22 = result.financialSeries.find((r) => r.financialYear === '2022-23');

    expect(fy17.profitTransition).toBe('loss_to_profit');
    expect(fy17.yoyProfitPct).toBeNull();
    expect(fy17.yoyRevenuePct).toBeCloseTo(423.91, 1);

    expect(fy18.yoyRevenuePct).toBeCloseTo(122.72, 1);
    expect(fy18.yoyProfitPct).toBeCloseTo(343.9, 1);

    expect(fy19.profitTransition).toBe('profit_to_loss');
    expect(fy19.yoyProfitPct).toBeNull();
    expect(fy19.yoyRevenuePct).toBeCloseTo(-7.64, 1);

    expect(fy22.yoyRevenuePct).toBeCloseTo(54.52, 1);
    expect(fy22.yoyProfitPct).toBeCloseTo(81.21, 1);
  });

  it('attaches superseded S1166 to FY 2021-22 timeline and tracks shareholder history', () => {
    const fy21Timeline = result.timeline.find((t) => t.financialYear === '2021-22');
    expect(fy21Timeline.accounts.filingId).toBe('S1171');
    expect(fy21Timeline.supersededAccounts.map((a) => a.id)).toEqual(['S1166']);

    expect(result.summary.shareholderHistory).toEqual([
      { financialYear: '2016-17', shareholders: 2, filingId: 'S1015', filedDate: '2017-11-26' },
      { financialYear: '2017-18', shareholders: 2, filingId: 'S1043', filedDate: '2018-11-29' },
      { financialYear: '2022-23', shareholders: 5, filingId: 'S1205', filedDate: '2023-11-28' },
    ]);
    expect(result.unassignedFilings).toHaveLength(0);
  });
});

describe('analyzeDataset edge cases & rule configurability', () => {
  it('treats a loan repayment without a matching registration neutrally as a dataset gap (never suspicious)', () => {
    const result = runFullPipeline({
      company: 'Prior Loan Pvt Ltd',
      filings: [
        {
          id: 'L99',
          form: 'Loan repaid',
          filed: '2022-05-10',
          financial_year: null,
          lender: 'National Bank',
          amount_inr: 5000000,
        },
      ],
    });

    const gapIssue = result.issues.find(
      (i) => i.code === 'LOAN_REGISTRATION_NOT_IN_DATASET'
    );
    expect(gapIssue).toBeDefined();
    expect(gapIssue.category).toBe('gaps');
    expect(gapIssue.whatWeFound).not.toMatch(/suspicious|conflict|fraud/i);
    expect(result.summary.issueCounts.verify).toBe(0);
    expect(result.summary.loans.hasDateConflict).toBe(false);
  });

  it('produces zero loan issues when repayment is cleanly dated after registration', () => {
    const result = runFullPipeline({
      company: 'Clean Loan Pvt Ltd',
      filings: [
        {
          id: 'L1',
          form: 'Loan registered',
          filed: '2020-01-10',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 5000000,
        },
        {
          id: 'L2',
          form: 'Loan repaid',
          filed: '2022-06-15',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 5000000,
        },
      ],
    });

    expect(result.summary.loans.hasDateConflict).toBe(false);
    expect(result.summary.loans.loanSummaries[0].status).toBe('repaid_per_filings');
    expect(result.summary.issueCounts.total).toBe(0);
  });

  it('supports overriding anomaly thresholds cleanly', () => {
    // Raise scale-drop threshold above 99% so S1239 (-98.6%) is not triggered
    const strictResult = runFullPipeline(sampleFilings, {
      thresholds: { SCALE_DROP_MIN_RATIO: 0.995 },
    });

    expect(ANALYSIS_THRESHOLDS.SCALE_DROP_MIN_RATIO).toBe(0.9);
    expect(
      strictResult.issues.some((i) => i.code === 'SCALE_ANOMALY')
    ).toBe(false);
    const fy24 = strictResult.financialSeries.find(
      (r) => r.financialYear === '2024-25'
    );
    expect(fy24.priorYearHasAnomaly).toBe(false);
    expect(fy24.yoyRevenuePct).not.toBeNull();
  });

  it('handles empty filings arrays gracefully without crashing', () => {
    const result = runFullPipeline({
      company: 'Empty Co Pvt Ltd',
      filings: [],
    });

    expect(result.financialSeries).toEqual([]);
    expect(result.timeline).toEqual([]);
    expect(result.issues).toEqual([]);
    expect(result.summary.issueCounts).toEqual({
      total: 0,
      verify: 0,
      gaps: 0,
      cleaned: 0,
    });
  });

  it('does not double-count INVALID_FINANCIAL_YEAR across Layer 1 and Layer 2 and preserves unassigned filings', () => {
    const result = runFullPipeline({
      company: 'Malformed FY Pvt Ltd',
      filings: [
        {
          id: 'A1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: 'FY24',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
      ],
    });

    const fyIssues = result.issues.filter((i) =>
      i.code.includes('INVALID_FINANCIAL_YEAR')
    );
    expect(fyIssues).toHaveLength(1);
    expect(fyIssues[0].code).toBe('INVALID_FINANCIAL_YEAR');
    expect(result.unassignedFilings).toHaveLength(1);
    expect(result.unassignedFilings[0].id).toBe('A1');
  });

  it('emits NON_STANDARD_DATE_FORMAT for non-duplicate DD/MM/YYYY filings', () => {
    const result = runFullPipeline({
      company: 'Date Format Pvt Ltd',
      filings: [
        {
          id: 'D1',
          form: 'Incorporation',
          filed: '11/07/2016',
          financial_year: null,
          directors: ['Meera Joshi'],
          capital_inr: 100000,
        },
      ],
    });

    const dateIssue = result.issues.find(
      (i) => i.code === 'NON_STANDARD_DATE_FORMAT'
    );
    expect(dateIssue).toBeDefined();
    expect(dateIssue.category).toBe('cleaned');
    expect(dateIssue.filingIds).toEqual(['D1']);
  });
});
