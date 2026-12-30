import { describe, it, expect } from 'vitest';
import { validateFilingsInput, VALIDATION_LIMITS } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('validateFilingsInput', () => {
  it('accepts the original filings.json object with zero warnings', () => {
    const result = validateFilingsInput(sampleFilings);

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.error).toBeNull();
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
    expect(result.data.company).toBe('Tarangini Packaging Private Limited');
    expect(result.data.note).toBe('This company and every figure are made up.');
    expect(result.data.filings).toHaveLength(19);
  });

  it('accepts a valid raw JSON string', () => {
    const result = validateFilingsInput(JSON.stringify(sampleFilings));

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
    expect(result.data.filings).toHaveLength(19);
  });

  it('clones filings safely so mutating output (including nested directors) does not alter original data', () => {
    const originalCopy = JSON.parse(JSON.stringify(sampleFilings));
    const result = validateFilingsInput(originalCopy);

    result.data.filings[0].form = 'Tampered';
    result.data.filings[0].directors.push('Injected Director');

    expect(originalCopy.filings[0].form).toBe('Incorporation');
    expect(originalCopy.filings[0].directors).toEqual([
      'Meera Joshi',
      'Arvind Rao',
    ]);
  });

  it('handles deeply nested objects inside a filing without a stack overflow', () => {
    const deepRoot = {};
    let cursor = deepRoot;
    for (let i = 0; i < 6000; i += 1) {
      cursor.nested = {};
      cursor = cursor.nested;
    }
    cursor.leaf = 'bottom';

    const result = validateFilingsInput({
      company: 'Deep Nest Pvt Ltd',
      filings: [
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          extra: deepRoot,
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(Object.is(result.data.filings[0].extra, deepRoot)).toBe(false);

    let clonedCursor = result.data.filings[0].extra;
    for (let i = 0; i < 6000; i += 1) {
      clonedCursor = clonedCursor.nested;
    }
    expect(clonedCursor.leaf).toBe('bottom');
  });

  it('handles a filing containing a __proto__ property safely without prototype pollution', () => {
    const rawJson = JSON.stringify({
      company: 'Proto Safety Pvt Ltd',
      filings: [
        JSON.parse(
          '{"id":"S1001","form":"Incorporation","filed":"2016-07-11","financial_year":null,"directors":["Meera Joshi"],"__proto__":{"polluted":true}}'
        ),
      ],
    });

    const result = validateFilingsInput(rawJson);

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    const filing = result.data.filings[0];
    expect(Object.prototype.polluted).toBeUndefined();
    expect(filing.polluted).toBeUndefined();
    expect(Object.getPrototypeOf(filing)).toBe(Object.prototype);
    expect(Object.prototype.hasOwnProperty.call(filing, '__proto__')).toBe(
      false
    );
    expect(filing.directors).toEqual(['Meera Joshi']);
  });

  it('rejects null, undefined, and empty/whitespace strings with clear messages', () => {
    for (const emptyInput of [null, undefined]) {
      const result = validateFilingsInput(emptyInput);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/no input provided/i);
      expect(result.totalWarnings).toBe(0);
      expect(result.data).toBeNull();
    }

    for (const blankString of ['', '   \n\t  ']) {
      const result = validateFilingsInput(blankString);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/input is empty/i);
      expect(result.totalWarnings).toBe(0);
      expect(result.data).toBeNull();
    }
  });

  it('rejects invalid JSON syntax without throwing', () => {
    const result = validateFilingsInput('{ "company": "Broken", filings: [ }');

    expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/invalid json syntax/i);
    expect(result.totalWarnings).toBe(0);
    expect(result.data).toBeNull();
  });

  it('rejects non-object top-level JSON values with the expected-object error message', () => {
    for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
      const result = validateFilingsInput(badInput);

      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/expected a json object/i);
      expect(result.data).toBeNull();
    }
  });

  it('rejects datasets where "filings" is missing or not an array', () => {
    const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
    expect(missing.ok).toBe(false);
    expect(missing.status).toBe('error');
    expect(missing.error).toMatch(/missing required "filings"/i);

    const notArray = validateFilingsInput({
      company: 'Acme Pvt Ltd',
      filings: 'none',
    });
    expect(notArray.ok).toBe(false);
    expect(notArray.status).toBe('error');
    expect(notArray.error).toMatch(/must be an array/i);
  });

  it('handles valid empty filings array as empty_filings (not an error)', () => {
    const result = validateFilingsInput({
      company: 'New Venture Private Limited',
      filings: [],
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('empty_filings');
    expect(result.error).toBeNull();
    expect(result.totalWarnings).toBe(0);
    expect(result.data.company).toBe('New Venture Private Limited');
    expect(result.data.note).toBeNull();
    expect(result.data.filings).toEqual([]);
  });

  it('returns an error (NOT empty_filings) when filings is non-empty but every entry is invalid', () => {
    const result = validateFilingsInput({
      company: 'Corrupt Data Pvt Ltd',
      filings: [null, 'bad row', 42, ['nested array']],
    });

    expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/none of the entries in "filings"/i);
    expect(result.data).toBeNull();
    expect(result.totalWarnings).toBe(4);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(4);
  });

  it('falls back safely with a warning when company name is missing, blank, or non-string', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

    for (const badCompany of [undefined, '', '   ', 12345, null]) {
      const result = validateFilingsInput({
        company: badCompany,
        filings: [baseFiling],
      });

      expect(result.ok).toBe(true);
      expect(result.status).toBe('valid');
      expect(result.data.company).toBe('Unnamed Company');
      expect(
        result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')
      ).toBe(true);
    }
  });

  it('handles non-string, blank, and very long top-level note fields without promising UI wrapping', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

    const nonStringNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: { text: 'wrong type' },
      filings: [baseFiling],
    });
    expect(nonStringNote.ok).toBe(true);
    expect(nonStringNote.data.note).toBeNull();
    expect(
      nonStringNote.warnings.some((w) => w.code === 'INVALID_NOTE_FIELD')
    ).toBe(true);

    const blankNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: '   ',
      filings: [baseFiling],
    });
    expect(blankNote.data.note).toBeNull();
    expect(blankNote.warnings).toHaveLength(0);

    const longNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: 'N'.repeat(VALIDATION_LIMITS.LONG_NOTE_CHARS + 50),
      filings: [baseFiling],
    });
    expect(longNote.ok).toBe(true);
    expect(longNote.data.note).toHaveLength(
      VALIDATION_LIMITS.LONG_NOTE_CHARS + 50
    );
    const longNoteWarning = longNote.warnings.find(
      (w) => w.code === 'LONG_NOTE'
    );
    expect(longNoteWarning).toBeDefined();
    expect(longNoteWarning.message).not.toMatch(/wrapping/i);
  });

  it('skips non-object items inside filings with a warning and keeps valid ones', () => {
    const result = validateFilingsInput({
      company: 'Mixed Data Pvt Ltd',
      filings: [
        null,
        'corrupt row',
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(result.totalWarnings).toBe(2);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(2);
  });

  it('distinguishes missing vs invalid id, form, and filed fields', () => {
    const missingId = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ form: 'Incorporation', filed: '2024-10-30', financial_year: null }],
    });
    expect(missingId.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bid\b/i),
      })
    );

    const missingForm = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', filed: '2024-10-30', financial_year: null }],
    });
    expect(missingForm.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bform\b/i),
      })
    );

    const missingFiled = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', form: 'Incorporation', financial_year: null }],
    });
    expect(missingFiled.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bfiled\b/i),
      })
    );

    const invalidTypes = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [
        {
          id: 1001,
          form: '   ',
          filed: 20241030,
          financial_year: null,
        },
      ],
    });
    expect(
      invalidTypes.warnings.some((w) => w.code === 'INCOMPLETE_FILING_ENTRY')
    ).toBe(false);
    expect(invalidTypes.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INVALID_FILING_FIELD',
        message: expect.stringMatching(/\bid\b.*\bform\b.*\bfiled\b/),
      })
    );
  });

  it('warns when financial_year is missing or null in Accounts and Annual return filings without mutating records', () => {
    const result = validateFilingsInput({
      company: 'Missing FY Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: null,
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S3',
          form: 'Annual return',
          filed: '2024-11-28',
          shareholders: 2,
        },
        {
          id: 'S4',
          form: 'Annual return',
          filed: '2024-11-28',
          financial_year: null,
          shareholders: 2,
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.data.filings).toHaveLength(4);

    const missingFyWarnings = result.warnings.filter(
      (w) => w.code === 'MISSING_FINANCIAL_YEAR'
    );
    expect(missingFyWarnings).toHaveLength(4);

    // Original data is preserved without inventing replacement values
    expect('financial_year' in result.data.filings[0]).toBe(false);
    expect(result.data.filings[1].financial_year).toBeNull();
    expect('financial_year' in result.data.filings[2]).toBe(false);
    expect(result.data.filings[3].financial_year).toBeNull();
  });

  it('warns when revenue or profit is missing in Accounts filings without inventing values', () => {
    const result = validateFilingsInput({
      company: 'Incomplete Accounts Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          profit: 12.5,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          revenue: 120.0,
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.data.filings).toHaveLength(2);

    const missingFields = result.warnings.filter(
      (w) => w.code === 'MISSING_FINANCIAL_FIELD'
    );
    expect(missingFields).toHaveLength(2);
    expect(missingFields[0].message).toMatch(/revenue/);
    expect(missingFields[1].message).toMatch(/profit/);

    expect('revenue' in result.data.filings[0]).toBe(false);
    expect('profit' in result.data.filings[1]).toBe(false);
  });

  it('allows all event filing forms to have a null financial_year with zero warnings', () => {
    const result = validateFilingsInput({
      company: 'Events Only Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 'Arvind Rao'],
          capital_inr: 100000,
        },
        {
          id: 'S2',
          form: 'Share allotment',
          filed: '2019-02-15',
          financial_year: null,
          shares: 15000,
          raised_inr: 4500000,
        },
        {
          id: 'S3',
          form: 'Loan registered',
          filed: '2020-01-20',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 12000000,
        },
        {
          id: 'S4',
          form: 'Director left',
          filed: '2020-12-02',
          financial_year: null,
          name: 'Arvind Rao',
        },
        {
          id: 'S5',
          form: 'Director joined',
          filed: '2020-12-02',
          financial_year: null,
          name: 'Farah Khan',
        },
        {
          id: 'S6',
          form: 'Loan repaid',
          filed: '2023-06-30',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 12000000,
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
  });

  it('warns on invalid numeric fields while allowing valid zero and negative numbers', () => {
    const validZeroAndNeg = validateFilingsInput({
      company: 'Valid Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 0,
          profit: -310000,
        },
      ],
    });
    expect(validZeroAndNeg.warnings).toHaveLength(0);

    const badNumbers = validateFilingsInput({
      company: 'Bad Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          revenue: '184.5',
          profit: null,
        },
        {
          id: 'S2',
          form: 'Loan registered',
          filed: '2024-01-10',
          financial_year: null,
          amount_inr: Infinity,
          shareholders: '5',
          capital_inr: Number.NaN,
        },
      ],
    });

    const numericWarnings = badNumbers.warnings.filter(
      (w) => w.code === 'INVALID_NUMERIC_FIELD'
    );
    expect(numericWarnings).toHaveLength(5);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/revenue/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/profit/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/amount_inr/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/shareholders/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/capital_inr/);
  });

  it('warns on invalid non-string financial_year values', () => {
    const result = validateFilingsInput({
      company: 'FY Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: 2024,
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '   ',
          revenue: 100,
          profit: 10,
        },
      ],
    });

    const fyWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_FINANCIAL_YEAR'
    );
    expect(fyWarnings).toHaveLength(2);
  });

  it('warns on invalid directors field (non-array or non-string entries)', () => {
    const result = validateFilingsInput({
      company: 'Directors Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: 'Meera Joshi',
        },
        {
          id: 'S2',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 123],
        },
      ],
    });

    const dirWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_DIRECTORS_FIELD'
    );
    expect(dirWarnings).toHaveLength(2);
  });

  it('loads normal large datasets accurately without claiming all records loaded when entries were skipped', () => {
    const longCompany = 'A'.repeat(
      VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS + 100
    );
    const manyFilings = [
      'invalid-entry-1',
      null,
      ...Array.from({ length: 210 }, (_, i) => ({
        id: `S${1000 + i}`,
        form: 'Annual return',
        filed: '2024-11-01',
        financial_year: '2023-24',
        shareholders: 2,
      })),
    ];

    const result = validateFilingsInput({
      company: longCompany,
      filings: manyFilings,
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(210);

    const companyWarning = result.warnings.find(
      (w) => w.code === 'LONG_COMPANY_NAME'
    );
    expect(companyWarning).toBeDefined();
    expect(companyWarning.message).not.toMatch(/wrapping/i);

    const largeWarning = result.warnings.find(
      (w) => w.code === 'LARGE_DATASET'
    );
    expect(largeWarning).toBeDefined();
    expect(largeWarning.message).toMatch(/210 valid filings loaded/i);
    expect(largeWarning.message).toMatch(/2 invalid entries were skipped/i);
    expect(largeWarning.message).not.toMatch(/all records were loaded/i);
  });

  it('rejects extreme inputs exceeding the raw text size limit', () => {
    const oversizedRaw = 'x'.repeat(VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS + 1);
    const result = validateFilingsInput(oversizedRaw);

    expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/5 MB safety limit/i);
    expect(result.data).toBeNull();
  });

  it('rejects extreme datasets exceeding the maximum filings safety limit', () => {
    const extremeFilings = Array.from(
      { length: VALIDATION_LIMITS.MAX_FILINGS_COUNT + 1 },
      () => ({
        id: 'S1',
        form: 'Annual return',
        filed: '2024-11-01',
        financial_year: '2023-24',
      })
    );

    const result = validateFilingsInput({
      company: 'Huge Corp Pvt Ltd',
      filings: extremeFilings,
    });

    expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/safety limit/i);
    expect(result.data).toBeNull();
  });

  it('caps warnings at MAX_WARNINGS while reporting exact totalWarnings', () => {
    const expectedTotal = VALIDATION_LIMITS.MAX_WARNINGS + 25;
    const noisyFilings = [
      ...Array.from({ length: expectedTotal }, () => 'bad'),
      {
        id: 'S1001',
        form: 'Incorporation',
        filed: '2016-07-11',
        financial_year: null,
      },
    ];

    const result = validateFilingsInput({
      company: 'Noisy Data Pvt Ltd',
      filings: noisyFilings,
    });

    expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(result.totalWarnings).toBe(expectedTotal);
    expect(result.warnings).toHaveLength(VALIDATION_LIMITS.MAX_WARNINGS + 1);
    const lastWarning = result.warnings[result.warnings.length - 1];
    expect(lastWarning.code).toBe('WARNINGS_TRUNCATED');
    expect(lastWarning.message).toMatch(/25 additional warning/);
  });
});
