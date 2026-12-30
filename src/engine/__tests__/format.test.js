import { describe, it, expect } from 'vitest';
import {
  toDisplayUnitValue,
  formatInr,
  formatSignedInr,
  formatInrExact,
  formatIndianNumber,
  formatPercent,
  formatSignedPercent,
  formatDate,
  formatRawFilingValue,
} from '../format';

describe('format.js display helpers', () => {
  it('converts rupees to lakhs, crores, and rupees for charts while preserving null', () => {
    expect(toDisplayUnitValue(1840000, 'lakhs')).toBe(18.4);
    expect(toDisplayUnitValue(112460000, 'crores')).toBe(11.246);
    expect(toDisplayUnitValue(891000, 'lakhs')).toBe(8.91);
    expect(toDisplayUnitValue(-310000, 'lakhs')).toBe(-3.1);
    expect(Object.is(toDisplayUnitValue(-0, 'lakhs'), 0)).toBe(true);
    expect(toDisplayUnitValue(null, 'lakhs')).toBeNull();
    expect(toDisplayUnitValue(NaN, 'crores')).toBeNull();
  });

  it('handles unexpected units and non-numeric values safely in toDisplayUnitValue', () => {
    expect(toDisplayUnitValue(100000, 'LAKHS')).toBe(1);
    expect(toDisplayUnitValue(100000, 'unknown')).toBe(1);
    expect(toDisplayUnitValue(100000, 'toString')).toBe(1);
    expect(toDisplayUnitValue(100000, '__proto__')).toBe(1);
    expect(toDisplayUnitValue(100000, null)).toBe(1);
    expect(toDisplayUnitValue(100000, 123)).toBe(1);
    expect(toDisplayUnitValue('100000', 'lakhs')).toBeNull();
    expect(toDisplayUnitValue(Infinity, 'lakhs')).toBeNull();
  });

  it('formats currency cleanly in Indian lakhs and crores with minus before ₹', () => {
    expect(formatInr(1840000, 'lakhs')).toBe('₹18.40 L');
    expect(formatInr(-310000, 'lakhs')).toBe('-₹3.10 L');
    expect(formatInr(112460000, 'lakhs')).toBe('₹1,124.60 L');
    expect(formatInr(112460000, 'crores')).toBe('₹11.25 Cr');
    expect(formatInr(891000, 'lakhs')).toBe('₹8.91 L');
    expect(formatInr(77000, 'lakhs')).toBe('₹0.77 L');
    expect(formatInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatInr(null, 'lakhs')).toBe('—');
  });

  it('handles invalid decimals, bad options, prototype unit keys, and zero-rounding signs safely in currency formatters', () => {
    expect(formatInr(1840000, 'lakhs', null)).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', 'bad')).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: -1 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 99 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: NaN })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: Infinity })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 1.5 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: '3' })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 0 })).toBe('₹18 L');

    expect(formatInr(100000, 'toString')).toBe('₹1.00 L');
    expect(formatInr(100000, null)).toBe('₹1.00 L');
    expect(formatInr('100000', 'lakhs')).toBe('—');
    expect(formatInr({}, 'lakhs')).toBe('—');

    // Values that round to 0.00 should not display -₹0.00 or +₹0.00
    expect(formatInr(-1, 'crores')).toBe('₹0.00 Cr');
    expect(formatSignedInr(1, 'crores')).toBe('₹0.00 Cr');
    expect(formatSignedInr(1000000, 'lakhs', null)).toBe('+₹10.00 L');
    expect(formatSignedInr('1000000', 'lakhs')).toBe('—');
  });

  it('formats signed currency deltas and exact INR with Indian grouping', () => {
    expect(formatSignedInr(1000000, 'lakhs')).toBe('+₹10.00 L');
    expect(formatSignedInr(-170000, 'lakhs')).toBe('-₹1.70 L');
    expect(formatSignedInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatSignedInr(null, 'lakhs')).toBe('—');

    expect(formatInrExact(100000)).toBe('₹1,00,000');
    expect(formatInrExact(4500000)).toBe('₹45,00,000');
    expect(formatInrExact(12000000)).toBe('₹1,20,00,000');
    expect(formatInrExact(-310000)).toBe('-₹3,10,000');
    expect(formatInrExact(undefined)).toBe('—');

    expect(formatIndianNumber(15000)).toBe('15,000');
    expect(formatIndianNumber('15000')).toBe('—');
    expect(formatIndianNumber(Infinity)).toBe('—');
  });

  it('formats percentages safely including invalid decimal arguments and unexpected input types', () => {
    expect(formatPercent(9.0965)).toBe('9.1%');
    expect(formatPercent(-16.847)).toBe('-16.8%');
    expect(formatPercent(null)).toBe('—');
    expect(formatPercent('9.1')).toBe('—');
    expect(formatPercent(Infinity)).toBe('—');

    // Invalid decimals fall back safely to 1 without throwing
    expect(formatPercent(9.0965, -2)).toBe('9.1%');
    expect(formatPercent(9.0965, 105)).toBe('9.1%');
    expect(formatPercent(9.0965, NaN)).toBe('9.1%');
    expect(formatPercent(9.0965, Infinity)).toBe('9.1%');
    expect(formatPercent(9.0965, null)).toBe('9.1%');
    expect(formatPercent(9.0965, 1.5)).toBe('9.1%');
    expect(formatPercent(9.0965, '2')).toBe('9.1%');
    expect(formatPercent(9.0965, 2)).toBe('9.10%');

    // Tiny values rounding to 0.0% avoid -0.0% / +0.0%
    expect(formatPercent(-0.001, 1)).toBe('0.0%');
    expect(formatSignedPercent(0.001, 1)).toBe('0.0%');

    expect(formatSignedPercent(54.516)).toBe('+54.5%');
    expect(formatSignedPercent(-7.638)).toBe('-7.6%');
    expect(formatSignedPercent(0)).toBe('0.0%');
    expect(formatSignedPercent(undefined)).toBe('—');
    expect(formatSignedPercent(54.516, -1)).toBe('+54.5%');
  });

  it('formats valid ISO dates and rejects impossible calendar dates safely', () => {
    expect(formatDate('2016-07-11')).toBe('11 Jul 2016');
    expect(formatDate('2019-10-29')).toBe('29 Oct 2019');
    expect(formatDate('2024-02-29')).toBe('29 Feb 2024'); // valid leap day
    expect(formatDate('2025-10-30')).toBe('30 Oct 2025');

    // Impossible calendar dates must not render as fake dates
    expect(formatDate('2021-02-29')).toBe('—');
    expect(formatDate('2020-04-31')).toBe('—');
    expect(formatDate('2020-01-00')).toBe('—');
    expect(formatDate('2020-01-99')).toBe('—');
    expect(formatDate('0000-01-01')).toBe('—');
    expect(formatDate('2021-02-29', '29/02/2021')).toBe('29/02/2021');

    // Non-string or blank inputs fall back safely
    expect(formatDate(null, '29/10/2019')).toBe('29/10/2019');
    expect(formatDate(null)).toBe('—');
    expect(formatDate(20241030, 12345)).toBe('—');
    expect(formatDate({}, '   ')).toBe('—');
  });

  it('formats raw filing summaries safely across valid and unexpected/incomplete records', () => {
    expect(
      formatRawFilingValue({
        form: 'Accounts',
        rawUnit: 'lakhs',
        rawRevenue: 8.91,
        rawProfit: 0.77,
      })
    ).toBe('Rev: 8.91 lakhs · Profit: 0.77 lakhs');

    expect(
      formatRawFilingValue({
        form: 'Loan registered',
        lender: 'Sample Bank',
        amountInr: 12000000,
      })
    ).toBe('Sample Bank · ₹1,20,00,000');

    expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: 5,
      })
    ).toBe('5 shareholders');

    expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: 1,
      })
    ).toBe('1 shareholder');

    expect(
      formatRawFilingValue({
        form: 'Director left',
        name: 'Arvind Rao',
      })
    ).toBe('Arvind Rao');

    // Unexpected types & missing fields must never crash or attach dangling units
    expect(formatRawFilingValue(null)).toBe('—');
    expect(formatRawFilingValue(undefined)).toBe('—');
    expect(formatRawFilingValue('not-an-object')).toBe('—');
    expect(formatRawFilingValue(123)).toBe('—');
    expect(formatRawFilingValue([])).toBe('—');
    expect(formatRawFilingValue({ form: 123 })).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Accounts',
        rawUnit: 'lakhs',
        rawRevenue: undefined,
        rawProfit: NaN,
      })
    ).toBe('Rev: — · Profit: —');
    expect(
      formatRawFilingValue({
        form: 'Incorporation',
        capitalInr: '100000',
        directors: ['Meera Joshi', null, 42, '   '],
      })
    ).toBe('Directors: Meera Joshi');
    expect(
      formatRawFilingValue({
        form: 'Loan registered',
        lender: {},
        amountInr: undefined,
      })
    ).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Director joined',
        name: 42,
      })
    ).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: undefined,
      })
    ).toBe('—');
  });
});
