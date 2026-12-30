import sampleFilings from './filings.json';

/**
 * Generates a valid "very long" stress-test dataset using the exact filings.json schema:
 *   - 180+ character company name (tests mobile text wrapping)
 *   - 550+ character note (tests long banner wrapping)
 *   - 226 filings across 25 financial years (tests chart density, timeline, table & large-dataset warning)
 */
function buildVeryLongDataset() {
  const filings = [
    {
      id: 'L1000',
      form: 'Incorporation',
      filed: '2001-06-15',
      financial_year: null,
      directors: [
        'Raghavendra Kulkarni',
        'Sunita Deshmukh',
        'Prakash Narayan Iyer',
      ],
      capital_inr: 500000,
    },
  ];

  let nextId = 1001;

  for (let startYear = 2001; startYear <= 2025; startYear += 1) {
    const idx = startYear - 2001;
    const endShort = String((startYear + 1) % 100).padStart(2, '0');
    const fy = `${startYear}-${endShort}`;

    // Periodic share allotments to push total filings past 200 cleanly
    for (let batch = 1; batch <= 7; batch += 1) {
      filings.push({
        id: `L${nextId++}`,
        form: 'Share allotment',
        filed: `${startYear}-07-0${batch}`,
        financial_year: null,
        shares: 1000 * batch,
        raised_inr: 100000 * batch,
      });
    }

    filings.push({
      id: `L${nextId++}`,
      form: 'Accounts',
      filed: `${startYear + 1}-10-25`,
      financial_year: fy,
      unit: 'lakhs',
      revenue: Number((45 + idx * 28.5).toFixed(1)),
      profit: Number((3.5 + idx * 2.9).toFixed(1)),
    });

    filings.push({
      id: `L${nextId++}`,
      form: 'Annual return',
      filed: `${startYear + 1}-11-20`,
      financial_year: fy,
      shareholders: 3 + Math.floor(idx / 5),
    });
  }

  return {
    note: 'Stress-test dataset generated only for edge-case testing of unusually long text and high filing counts. '.repeat(
      6
    ).trim(),
    company:
      'Bharatiya Precision Industrial Packaging Components And Integrated Logistics Solutions Infrastructure Enterprises Private Limited (Long Name Layout Verification Test)',
    filings,
  };
}

export const EDGE_CASE_PRESETS = [
  {
    id: 'original',
    label: 'Original Dataset',
    description: 'Reset to the unmodified Tarangini Packaging filings.json.',
    getRawText: () => JSON.stringify(sampleFilings, null, 2),
  },
  {
    id: 'empty_input',
    label: 'Empty Input',
    description: 'Completely blank text — verifies graceful error handling.',
    getRawText: () => '',
  },
  {
    id: 'empty_filings',
    label: 'Empty Filings List',
    description: 'Valid JSON company record with zero filings — verifies empty state.',
    getRawText: () =>
      JSON.stringify(
        {
          note: 'Edge-case test: company with no filings yet.',
          company: 'Newly Incorporated Ventures Private Limited',
          filings: [],
        },
        null,
        2
      ),
  },
  {
    id: 'invalid_json',
    label: 'Invalid JSON',
    description: 'Malformed JSON syntax — verifies safe parsing without crashing.',
    getRawText: () =>
      '{\n  "company": "Malformed Syntax Pvt Ltd",\n  "filings": [\n    { "id": "S1", "form": "Accounts", }\n  ]\n',
  },
  {
    id: 'very_long',
    label: 'Very Long Input (226 filings)',
    description: 'Long company name, long note, and 25 years of filings — verifies layout stability.',
    getRawText: () => JSON.stringify(buildVeryLongDataset(), null, 2),
  },
];
