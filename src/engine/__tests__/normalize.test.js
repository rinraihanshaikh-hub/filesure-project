import { describe, it, expect } from 'vitest';
import {
  parseFilingDate,
  parseFinancialYear,
  dateToFinancialYear,
  toRupees,
  normalizeDataset,
} from '../normalize';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('parseFilingDate', () => {
  it('parses standard YYYY-MM-DD dates', () => {
    expect(parseFilingDate('2019-10-29')).toEqual({
      raw: '2019-10-29',
      isoDate: '2019-10-29',
      format: 'YYYY-MM-DD',
      valid: true,
    });
  });

  it('parses DD/MM/YYYY dates and converts them to ISO format', () => {
    expect(parseFilingDate('29/10/2019')).toEqual({
      raw: '29/10/2019',
      isoDate: '2019-10-29',
      format: 'DD/MM/YYYY',
      valid: true,
    });
  });

  it('rejects impossible calendar dates and invalid strings', () => {
    expect(parseFilingDate('2021-02-29').valid).toBe(false);
    expect(parseFilingDate('31/04/2020').valid).toBe(false);
    expect(parseFilingDate('not-a-date').valid).toBe(false);
    expect(parseFilingDate('').valid).toBe(false);
    expect(parseFilingDate(null).valid).toBe(false);
  });
});

describe('parseFinancialYear', () => {
  it('accepts valid consecutive YYYY-YY strings including century rollovers', () => {
    expect(parseFinancialYear('2016-17')).toEqual({
      raw: '2016-17',
      financialYear: '2016-17',
      startYear: 2016,
      status: 'valid',
      valid: true,
    });

    expect(parseFinancialYear('1999-00')).toEqual({
      raw: '1999-00',
      financialYear: '1999-00',
      startYear: 1999,
      status: 'valid',
      valid: true,
    });
  });

  it('distinguishes missing (null/undefined) from invalid formats and non-consecutive spans', () => {
    expect(parseFinancialYear(null).status).toBe('missing');
    expect(parseFinancialYear(undefined).status).toBe('missing');

    for (const badFy of ['2022-25', '2022/23', 'FY23', '2023', '', '   ', 2023]) {
      const parsed = parseFinancialYear(badFy);
      expect(parsed.status).toBe('invalid');
      expect(parsed.valid).toBe(false);
      expect(parsed.financialYear).toBeNull();
      expect(parsed.startYear).toBeNull();
    }
  });
});

describe('dateToFinancialYear', () => {
  it('maps April–March dates to the correct Indian financial year', () => {
    expect(dateToFinancialYear('2016-07-11')).toBe('2016-17');
    expect(dateToFinancialYear('2019-02-15')).toBe('2018-19');
    expect(dateToFinancialYear('2020-03-31')).toBe('2019-20');
    expect(dateToFinancialYear('2020-04-01')).toBe('2020-21');
    expect(dateToFinancialYear('2020-12-02')).toBe('2020-21');
  });
});

describe('toRupees', () => {
  it('converts rupees, lakhs, and crores cleanly without floating-point errors', () => {
    expect(toRupees(1840000, 'rupees')).toBe(1840000);
    expect(toRupees(-310000, 'rupees')).toBe(-310000);
    expect(toRupees(214.7, 'lakhs')).toBe(21470000);
    expect(toRupees(-22.6, 'lakhs')).toBe(-2260000);
    expect(toRupees(6.38, 'crores')).toBe(63800000);
    expect(toRupees(0.54, 'crores')).toBe(5400000);
    expect(toRupees(8.91, 'lakhs')).toBe(891000);
    expect(toRupees(0.77, 'lakhs')).toBe(77000);
    expect(toRupees(1124.6, 'lakhs')).toBe(112460000);
  });

  it('normalizes -0 to 0 and returns null for invalid units, non-finite numbers, or unsafe integer overflow', () => {
    expect(Object.is(toRupees(-0.4, 'rupees'), 0)).toBe(true);
    expect(Object.is(toRupees(-0, 'lakhs'), 0)).toBe(true);
    expect(toRupees(100, 'thousands')).toBeNull();
    expect(toRupees(NaN, 'lakhs')).toBeNull();
    expect(toRupees(Infinity, 'crores')).toBeNull();
    expect(toRupees('100', 'lakhs')).toBeNull();
    expect(toRupees(1e15, 'crores')).toBeNull();
  });
});

describe('normalizeDataset on filings.json', () => {
  const validated = validateFilingsInput(sampleFilings);
  const normalized = normalizeDataset(validated.data);

  it('deduplicates S1081 (19 raw filings -> 18 unique filings) and logs the variant date format', () => {
    expect(normalized.rawFilingCount).toBe(19);
    expect(normalized.filings).toHaveLength(18);
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(1);
    expect(normalized.metadata.duplicatesRemoved[0].id).toBe('S1081');
    expect(normalized.metadata.duplicatesRemoved[0].duplicateCount).toBe(1);
    expect(normalized.metadata.duplicatesRemoved[0].totalOccurrences).toBe(2);
    expect(normalized.metadata.duplicatesRemoved[0].rawDateVariants).toEqual(
      expect.arrayContaining(['29/10/2019', '2019-10-29'])
    );
    expect(normalized.metadata.nonStandardDates).toHaveLength(1);
    expect(normalized.metadata.nonStandardDates[0].id).toBe('S1081');
    expect(normalized.metadata.duplicateIdConflicts).toHaveLength(0);
    expect(normalized.metadata.invalidFinancialYears).toHaveLength(0);
  });

  it('converts mixed currency units accurately while keeping S1239 strictly as-filed', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

    expect(byId.S1014.revenueInr).toBe(1840000);
    expect(byId.S1014.profitInr).toBe(-310000);
    expect(byId.S1204.revenueInr).toBe(63800000);
    expect(byId.S1204.profitInr).toBe(5400000);
    // Strict rule: S1239 stays at its as-filed value (8.91 lakhs, NOT assumed crores)
    expect(byId.S1239.revenueInr).toBe(891000);
    expect(byId.S1239.profitInr).toBe(77000);
    expect(byId.S1266.revenueInr).toBe(112460000);
    expect(byId.S1266.profitInr).toBe(10230000);

    expect(normalized.metadata.accountUnitsUsed).toEqual(
      expect.arrayContaining(['rupees', 'lakhs', 'crores'])
    );
  });

  it('links revised FY 2021-22 accounts (S1166 -> S1171) and calculates exact revision delta', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

    expect(byId.S1166.isSuperseded).toBe(true);
    expect(byId.S1166.supersededBy).toBe('S1171');
    expect(byId.S1171.isSuperseded).toBe(false);
    expect(byId.S1171.supersedes).toBe('S1166');
    expect(byId.S1171.supersededIds).toEqual(['S1166']);

    expect(normalized.metadata.revisions).toHaveLength(1);
    const rev = normalized.metadata.revisions[0];
    expect(rev.financialYear).toBe('2021-22');
    expect(rev.revisionCount).toBe(1);
    expect(rev.isExplicitRevision).toBe(true);
    expect(rev.revenueDeltaInr).toBe(1000000); // +₹10 lakhs
    expect(rev.profitDeltaInr).toBe(-170000); // -₹1.7 lakhs
    expect(rev.supersededFilings).toHaveLength(1);
    expect(rev.supersededFilings[0].id).toBe('S1166');
  });

  it('sorts filings chronologically without altering S1190 recorded date and catches all out-of-order rows (S1130, S1131, S1190)', () => {
    const dates = normalized.filings.map((f) => f.isoDate);
    const sortedCopy = [...dates].sort();
    expect(dates).toEqual(sortedCopy);

    const s1190 = normalized.filings.find((f) => f.id === 'S1190');
    expect(s1190.isoDate).toBe('2019-06-30'); // Never guessed or modified

    const outOfOrderIds = normalized.metadata.outOfOrderFilings.map((o) => o.id);
    expect(outOfOrderIds).toEqual(['S1130', 'S1131', 'S1190']);
    expect(normalized.metadata.outOfOrderFilings[0].precededById).toBe('S1129');
    expect(normalized.metadata.outOfOrderFilings[1].precededById).toBe('S1129');
    expect(normalized.metadata.outOfOrderFilings[2].precededById).toBe('S1171');
  });

  it('produces 8 active Accounts records in ascending financial-year order', () => {
    expect(normalized.activeAccounts).toHaveLength(8);
    expect(normalized.activeAccounts.map((a) => a.financialYear)).toEqual([
      '2016-17',
      '2017-18',
      '2018-19',
      '2019-20',
      '2021-22',
      '2022-23',
      '2023-24',
      '2024-25',
    ]);
  });
});

describe('normalizeDataset edge cases & data integrity fixes', () => {
  it('never invents derivedFinancialYear for Accounts or Annual return with missing/invalid financial_year, while deriving it for event filings', () => {
    const normalized = normalizeDataset({
      company: 'No Invented FY Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'E1',
          form: 'Incorporation',
          filed: '2019-02-15',
          financial_year: null,
          capital_inr: 100000,
        },
        {
          id: 'A1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: null,
          unit: 'lakhs',
          revenue: 50,
          profit: 5,
        },
        {
          id: 'R1',
          form: 'Annual return',
          filed: '2024-11-28',
          financial_year: 'FY24',
          shareholders: 2,
        },
      ],
    });

    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));
    expect(byId.E1.derivedFinancialYear).toBe('2018-19');
    expect(byId.A1.financialYear).toBeNull();
    expect(byId.A1.derivedFinancialYear).toBeNull();
    expect(byId.R1.financialYear).toBeNull();
    expect(byId.R1.derivedFinancialYear).toBeNull();

    expect(normalized.metadata.invalidFinancialYears).toHaveLength(1);
    expect(normalized.metadata.invalidFinancialYears[0]).toMatchObject({
      id: 'R1',
      rawFinancialYear: 'FY24',
    });
  });

  it('sorts activeAccounts by financial year even when an earlier year was filed late, and keeps missing-FY accounts separate without superseding each other', () => {
    const normalized = normalizeDataset({
      company: 'Late Filing Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'A22',
          form: 'Accounts',
          filed: '2022-10-20',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 200,
          profit: 20,
        },
        {
          id: 'A21_LATE',
          form: 'Accounts',
          filed: '2023-05-15',
          financial_year: '2020-21',
          unit: 'lakhs',
          revenue: 150,
          profit: 10,
        },
        {
          id: 'A_NO_FY_1',
          form: 'Accounts',
          filed: '2023-08-01',
          financial_year: null,
          unit: 'lakhs',
          revenue: 10,
          profit: 1,
        },
        {
          id: 'A_NO_FY_2',
          form: 'Accounts',
          filed: '2023-09-01',
          financial_year: '2022-25',
          unit: 'lakhs',
          revenue: 20,
          profit: 2,
        },
      ],
    });

    expect(normalized.activeAccounts.map((a) => a.id)).toEqual([
      'A21_LATE',
      'A22',
      'A_NO_FY_1',
      'A_NO_FY_2',
    ]);
    expect(normalized.metadata.revisions).toHaveLength(0);
    expect(normalized.activeAccounts.every((a) => !a.isSuperseded)).toBe(true);
  });

  it('sanitizes NaN, Infinity, and -0 across numeric fields and isolates raw input references when called directly', () => {
    const originalInput = {
      company: 'Direct Call Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2020-07-01',
          financial_year: null,
          directors: ['Meera Joshi'],
          capital_inr: -0,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2021-10-30',
          financial_year: '2020-21',
          unit: 'lakhs',
          revenue: Number.NaN,
          profit: Infinity,
          shares: -Infinity,
          shareholders: -0,
        },
      ],
    };

    const normalized = normalizeDataset(originalInput);
    const s1 = normalized.filings.find((f) => f.id === 'S1');
    const s2 = normalized.filings.find((f) => f.id === 'S2');

    expect(Object.is(s1.capitalInr, 0)).toBe(true);
    expect(s2.rawRevenue).toBeNull();
    expect(s2.rawProfit).toBeNull();
    expect(s2.revenueInr).toBeNull();
    expect(s2.profitInr).toBeNull();
    expect(s2.shares).toBeNull();
    expect(Object.is(s2.shareholders, 0)).toBe(true);

    // Mutating normalized raw or directors must not touch originalInput
    s1.raw.directors.push('Tampered');
    s1.directors.push('Tampered2');
    expect(originalInput.filings[0].directors).toEqual(['Meera Joshi']);
  });

  it('flags non-identical records sharing the same ID as duplicateIdConflicts with unique recordKeys', () => {
    const normalized = normalizeDataset({
      company: 'ID Conflict Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S2001',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2001',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 150,
          profit: 15,
        },
        // Unknown-unit records with different rawRevenue must also stay distinct
        {
          id: 'S2002',
          form: 'Accounts',
          filed: '2024-10-29',
          financial_year: '2023-24',
          unit: 'thousands',
          revenue: 50,
          profit: 5,
        },
        {
          id: 'S2002',
          form: 'Accounts',
          filed: '2024-10-29',
          financial_year: '2023-24',
          unit: 'thousands',
          revenue: 90,
          profit: 9,
        },
      ],
    });

    expect(normalized.filings).toHaveLength(4);
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(0);
    expect(normalized.metadata.duplicateIdConflicts).toHaveLength(2);
    expect(normalized.metadata.duplicateIdConflicts.map((c) => c.id)).toEqual([
      'S2001',
      'S2002',
    ]);
    expect(normalized.filings.every((f) => f.hasIdConflict)).toBe(true);
    const uniqueKeys = new Set(normalized.filings.map((f) => f.recordKey));
    expect(uniqueKeys.size).toBe(4);
  });

  it('produces one consolidated summary when 3+ exact duplicates exist and keeps the YYYY-MM-DD copy', () => {
    const normalized = normalizeDataset({
      company: 'Triple Duplicate Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
      ],
    });

    expect(normalized.filings).toHaveLength(1);
    expect(normalized.filings[0].dateFormat).toBe('YYYY-MM-DD');
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(1);
    expect(normalized.metadata.duplicatesRemoved[0]).toMatchObject({
      id: 'S1081',
      duplicateCount: 2,
      totalOccurrences: 3,
    });
    expect(normalized.metadata.duplicatesRemoved[0].rawDateVariants).toEqual(
      expect.arrayContaining(['29/10/2019', '2019-10-29'])
    );
  });

  it('tracks full 3-step revision chains and never lets an invalid-date entry supersede a dated filing', () => {
    const normalized = normalizeDataset({
      company: 'Multi Revision Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'R1',
          form: 'Accounts',
          filed: '2022-10-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'R2',
          form: 'Accounts',
          filed: '2022-11-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 110,
          profit: 11,
          note: 'Revised',
        },
        {
          id: 'R3',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 125,
          profit: 14,
          note: 'Revised',
        },
        // Invalid date entry for another FY should NOT supersede valid dated entry
        {
          id: 'B1',
          form: 'Accounts',
          filed: '2023-10-20',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 200,
          profit: 20,
        },
        {
          id: 'B2_BAD_DATE',
          form: 'Accounts',
          filed: 'not-a-date',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 999,
          profit: 99,
          note: 'Revised',
        },
      ],
    });

    const rev21 = normalized.metadata.revisions.find(
      (r) => r.financialYear === '2021-22'
    );
    expect(rev21.revisionCount).toBe(2);
    expect(rev21.originalId).toBe('R1');
    expect(rev21.revisedId).toBe('R3');
    expect(rev21.revenueDeltaInr).toBe(2500000); // +25 lakhs from R1 to R3
    expect(rev21.profitDeltaInr).toBe(400000); // +4 lakhs from R1 to R3
    expect(rev21.supersededFilings.map((f) => f.id)).toEqual(['R1', 'R2']);

    const active22 = normalized.activeAccounts.find(
      (a) => a.financialYear === '2022-23'
    );
    expect(active22.id).toBe('B1');
  });
});
