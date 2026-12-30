# JSON input validation code review

| Field | Value |
| :--- | :--- |
| **Exported** | December 30, 2026 at 5:34 PM |
| **Model** | claude-sonnet-5-6 |
| **Messages** | 10 |
| **Source** | [View in Claude](https://claude.ai/chat/0315fcc0-b182-3a37-a7c3-73f50a04303e) |

---

## 💬 Conversation

### 👤 User

**Attachment: validate.js** (text/javascript · 5.7 KB)

> **Extracted content**
>
> /**
>  * Layer 1: Input Validation
>  *
>  * Checks raw JSON strings or parsed objects before they enter the data engine.
>  * Based strictly on the actual top-level structure of filings.json:
>  *   { company, note, filings: [...] }
>  *
>  * Never mutates the original input and never throws on malformed data.
>  */
> 
> const LONG_TEXT_LIMIT = 150;
> const LARGE_DATASET_THRESHOLD = 200;
> 
> function isPlainObject(value) {
>   return typeof value === 'object' && value !== null && !Array.isArray(value);
> }
> 
> /**
>  * Validates raw JSON text or an already-parsed object.
>  *
>  * @param {string | object | null | undefined} input
>  * @returns {{
>  *   ok: boolean,
>  *   status: 'valid' | 'empty_filings' | 'error',
>  *   error: string | null,
>  *   warnings: Array<{ code: string, message: string }>,
>  *   data: { company: string, note: string | null, filings: Array<object> } | null
>  * }}
>  */
> export function validateFilingsInput(input) {
>   const warnings = [];
> 
>   // 1. Guard against completely empty input
>   if (input === null || input === undefined) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'No input provided. Please paste or upload a JSON dataset.',
>       warnings,
>       data: null,
>     };
>   }
> 
>   let parsed = input;
> 
>   // 2. If the input is a string (e.g., pasted or uploaded), parse it safely
>   if (typeof input === 'string') {
>     const trimmed = input.trim();
>     if (trimmed.length === 0) {
>       return {
>         ok: false,
>         status: 'error',
>         error: 'Input is empty. Please paste or upload a valid JSON dataset.',
>         warnings,
>         data: null,
>       };
>     }
> 
>     try {
>       parsed = JSON.parse(trimmed);
>     } catch {
>       return {
>         ok: false,
>         status: 'error',
>         error:
>           'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.',
>         warnings,
>         data: null,
>       };
>     }
>   }
> 
>   // 3. Top-level value must be a JSON object (not an array, number, string, or null)
>   if (!isPlainObject(parsed)) {
>     return {
>       ok: false,
>       status: 'error',
>       error:
>         'Expected a JSON object containing a company name and a "filings" list.',
>       warnings,
>       data: null,
>     };
>   }
> 
>   // 4. The "filings" property must exist and be an array
>   if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'Missing required "filings" field in the JSON dataset.',
>       warnings,
>       data: null,
>     };
>   }
> 
>   if (!Array.isArray(parsed.filings)) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'The "filings" field must be an array of filing records.',
>       warnings,
>       data: null,
>     };
>   }
> 
>   // 5. Read "company" safely (warn and fall back if missing/blank)
>   let company = 'Unnamed Company';
>   if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
>     company = parsed.company.trim();
>     if (company.length > LONG_TEXT_LIMIT) {
>       warnings.push({
>         code: 'LONG_COMPANY_NAME',
>         message: `Company name is unusually long (${company.length} characters). Displayed with text wrapping.`,
>       });
>     }
>   } else {
>     warnings.push({
>       code: 'MISSING_COMPANY_NAME',
>       message:
>         'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.',
>     });
>   }
> 
>   // 6. Read optional "note" safely
>   let note = null;
>   if (parsed.note !== undefined && parsed.note !== null) {
>     if (typeof parsed.note === 'string') {
>       const trimmedNote = parsed.note.trim();
>       if (trimmedNote.length > 0) {
>         note = trimmedNote;
>       }
>     } else {
>       warnings.push({
>         code: 'INVALID_NOTE_FIELD',
>         message:
>           'The top-level "note" field is not text and was ignored.',
>       });
>     }
>   }
> 
>   // 7. Filter and inspect each entry inside "filings" without mutating the original array
>   const validFilings = [];
> 
>   parsed.filings.forEach((entry, index) => {
>     if (!isPlainObject(entry)) {
>       warnings.push({
>         code: 'INVALID_FILING_ENTRY',
>         message: `Skipped filing at index ${index} because it is not a valid JSON object.`,
>       });
>       return;
>     }
> 
>     const missingFields = [];
>     if (typeof entry.id !== 'string' || entry.id.trim().length === 0) {
>       missingFields.push('id');
>     }
>     if (typeof entry.form !== 'string' || entry.form.trim().length === 0) {
>       missingFields.push('form');
>     }
>     if (typeof entry.filed !== 'string' || entry.filed.trim().length === 0) {
>       missingFields.push('filed');
>     }
> 
>     if (missingFields.length > 0) {
>       warnings.push({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: `Filing at index ${index} is missing expected field(s): ${missingFields.join(', ')}.`,
>       });
>     }
> 
>     // Shallow copy so downstream layers never mutate the original input
>     validFilings.push({ ...entry });
>   });
> 
>   // 8. Note unusually large datasets (handled gracefully without crashing)
>   if (validFilings.length > LARGE_DATASET_THRESHOLD) {
>     warnings.push({
>       code: 'LARGE_DATASET',
>       message: `Large dataset detected (${validFilings.length} filings). All records were loaded.`,
>     });
>   }
> 
>   // 9. Valid dataset with zero usable filings -> empty state (not a crash/error)
>   if (validFilings.length === 0) {
>     return {
>       ok: true,
>       status: 'empty_filings',
>       error: null,
>       warnings,
>       data: {
>         company,
>         note,
>         filings: [],
>       },
>     };
>   }
> 
>   return {
>     ok: true,
>     status: 'valid',
>     error: null,
>     warnings,
>     data: {
>       company,
>       note,
>       filings: validFilings,
>     },
>   };
> }
>

**Attachment: validate.test.js** (text/javascript · 5.4 KB)

> **Extracted content**
>
> import { describe, it, expect } from 'vitest';
> import { validateFilingsInput } from '../validate';
> import sampleFilings from '../../data/filings.json';
> 
> describe('validateFilingsInput', () => {
>   it('accepts the original filings.json object with zero warnings', () => {
>     const result = validateFilingsInput(sampleFilings);
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.error).toBeNull();
>     expect(result.warnings).toHaveLength(0);
>     expect(result.data.company).toBe('Tarangini Packaging Private Limited');
>     expect(result.data.note).toBe('This company and every figure are made up.');
>     expect(result.data.filings).toHaveLength(19);
>   });
> 
>   it('accepts a valid raw JSON string', () => {
>     const raw = JSON.stringify(sampleFilings);
>     const result = validateFilingsInput(raw);
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(19);
>   });
> 
>   it('rejects null, undefined, and empty/whitespace strings', () => {
>     for (const emptyInput of [null, undefined, '', '   \n\t  ']) {
>       const result = validateFilingsInput(emptyInput);
> 
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toBeTruthy();
>       expect(result.data).toBeNull();
>     }
>   });
> 
>   it('rejects invalid JSON syntax without throwing', () => {
>     const result = validateFilingsInput('{ "company": "Broken", filings: [ }');
> 
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/invalid json/i);
>     expect(result.data).toBeNull();
>   });
> 
>   it('rejects non-object top-level JSON values', () => {
>     for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
>       const result = validateFilingsInput(badInput);
> 
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.data).toBeNull();
>     }
>   });
> 
>   it('rejects datasets where "filings" is missing or not an array', () => {
>     const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
>     expect(missing.ok).toBe(false);
>     expect(missing.status).toBe('error');
>     expect(missing.error).toMatch(/missing required "filings"/i);
> 
>     const notArray = validateFilingsInput({
>       company: 'Acme Pvt Ltd',
>       filings: 'none',
>     });
>     expect(notArray.ok).toBe(false);
>     expect(notArray.status).toBe('error');
>     expect(notArray.error).toMatch(/must be an array/i);
>   });
> 
>   it('handles valid empty filings array as empty_filings (not an error)', () => {
>     const result = validateFilingsInput({
>       company: 'New Venture Private Limited',
>       filings: [],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('empty_filings');
>     expect(result.error).toBeNull();
>     expect(result.data.company).toBe('New Venture Private Limited');
>     expect(result.data.note).toBeNull();
>     expect(result.data.filings).toEqual([]);
>   });
> 
>   it('falls back safely with a warning when company name is missing', () => {
>     const result = validateFilingsInput({
>       filings: [
>         {
>           id: 'S1001',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.company).toBe('Unnamed Company');
>     expect(result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')).toBe(
>       true
>     );
>   });
> 
>   it('skips non-object items inside filings with a warning and keeps valid ones', () => {
>     const result = validateFilingsInput({
>       company: 'Mixed Data Pvt Ltd',
>       filings: [
>         null,
>         'corrupt row',
>         {
>           id: 'S1001',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(
>       result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
>     ).toHaveLength(2);
>   });
> 
>   it('warns on filing entries missing id, form, or filed without dropping them', () => {
>     const result = validateFilingsInput({
>       company: 'Partial Record Pvt Ltd',
>       filings: [{ financial_year: '2022-23', revenue: 100 }],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(
>       result.warnings.some((w) => w.code === 'INCOMPLETE_FILING_ENTRY')
>     ).toBe(true);
>   });
> 
>   it('handles very long company names and large filing lists safely', () => {
>     const longCompany = 'A'.repeat(250);
>     const manyFilings = Array.from({ length: 250 }, (_, i) => ({
>       id: `S${1000 + i}`,
>       form: 'Annual return',
>       filed: '2024-11-01',
>       financial_year: '2023-24',
>       shareholders: 2,
>     }));
> 
>     const result = validateFilingsInput({
>       company: longCompany,
>       filings: manyFilings,
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(250);
>     expect(result.warnings.some((w) => w.code === 'LONG_COMPANY_NAME')).toBe(
>       true
>     );
>     expect(result.warnings.some((w) => w.code === 'LARGE_DATASET')).toBe(true);
>   });
> });
>

**Attachment: FileSure Internship Assignment.pdf** (164.9 KB)

I've finished the first part of my project, which checks the JSON input, and I've also written some tests for it.
Can you go through both files properly and tell me honestly if everything looks correct?
I mainly want you to check:

- Is there anything in the code that could cause a problem?
- Have I missed any important edge cases?
- Are the tests actually checking the right things?
- Could invalid or unusually large JSON cause the app to crash?
- Is there anything that I've made more complicated than it needs to be?

If you find an actual issue, please point me to the exact part and explain why it's a problem. Also suggest how I should fix it.
Please don't suggest changes just for the sake of it. If something is already correct, let me know that too.
For now, just review these two files. Don't rewrite anything or move to the next layer.

---

### 🤖 claude-sonnet-5-6

I'll go through both files and run the validator on some awkward inputs, so the findings are tested rather than guessed.

No crashes so far, but a few results look wrong. Next I'll check whether your tests would notice if parts of the validator were broken.

Your foundation is solid: I couldn't make the validator crash. But it lets some bad data through without a warning, and the tests are weaker than "11 passing" suggests.

#### Worth fixing

1. **Step 7 only checks **`id`**, **`form`** and **`filed`**.** An Accounts entry with `"revenue": "214.7"` (text, not a number), or with no `financial_year`, comes out `valid` with zero warnings. The `normalize.js` in your chat PDF would turn that revenue into `null` without logging it. It would also fill `derivedFinancialYear` from the filing date, so 2022-23 accounts filed in October 2023 get 2023-24 there.

   **Fix:** in the same loop, warn when:

- an Accounts entry's `revenue` or `profit` fails `Number.isFinite`
- `capital_inr`, `raised_inr`, `amount_inr`, `shares` or `shareholders` is present but isn't a number
- an Accounts or Annual return entry has no `financial_year`

1. **Step 9 calls a list of pure junk "empty".** `[null, "abc", 5]` returns `ok: true` and `empty_filings`, so your page would say there are no filings when there are three broken ones. Before step 9, if `parsed.filings.length > 0 && validFilings.length === 0`, return an error and keep the warnings.
2. **Large bad input isn't limited.** A 2 MB input of junk entries produced 1,000,000 warnings, and displaying those would freeze the page. Cap the text length before `JSON.parse` and the number of filings after it (2 million characters and 5,000 filings are generous). Also group warnings by type, with a count.
3. **Some messages say more than the code knows.** `id: 1081` is reported as "missing" when it's only the wrong type. "Displayed with text wrapping" is something only your UI can promise, and "All records were loaded" is false if any entry was skipped.
4. **The shallow-copy comment overpromises.** The `directors` array is still shared: editing it in the result changed my original object. Copy that array too, or reword the comment.

#### Could it crash?

The validator didn't throw on 100,000 random and cut-off inputs, a million junk entries or extremely deep nesting. 200,000 valid filings took under half a second here.

The app could still crash later, because wrong types are passed through unchanged. If a table displays `filed: {"y": 2023}` directly, React throws and the page goes blank. Turn raw values into text before showing them.

#### Your tests

They aim at the right behaviour, but I broke the validator six ways and the 9 tests I could run still passed. The other 2 need `filings.json`, which isn't attached, but their assertions wouldn't catch these either.

- You can delete any one of the `id`, `form` or `filed` checks. Test 10's entry lacks all three and only looks for some warning, so also assert that the message contains `id, form, filed`.
- You can let arrays and numbers past the top-level object check. Test 5 checks that they're rejected but not why, so add `expect(result.error).toMatch(/expected a json object/i)`.
- You can remove the copy or break the note warning, because neither is tested.

Add a test for each fix above too.

#### Fine as it is

The `try`/`catch` around parsing, the type checks before `.trim()`, the separate error messages and treating `[]` as empty are all right. So is leaving date formats and units to Layer 2.

Nothing is badly over-complicated. If you like, a `fail(message)` helper could replace the repeated error objects, and the two success returns (identical apart from `status`) could be one.

**Outside the code:** your PDF shows two times for the 31 December deadline: 6:00 pm (Gemini's reading of a blurry screenshot) and 11:59 pm (the text you pasted). Please check the official page today or tomorrow.

---

### 👤 User

**Attachment: Attachment** (txt · 23.5 KB)

> **Extracted content**
>
> /**
>  * Layer 1: Input Validation
>  *
>  * Checks raw JSON strings or parsed objects before they enter the data engine.
>  * Based strictly on the actual fields present in filings.json:
>  *   Top-level: { company, note, filings: [...] }
>  *   Filing fields: id, form, filed, financial_year, directors,
>  *                  revenue, profit, capital_inr, raised_inr, amount_inr,
>  *                  shares, shareholders
>  *
>  * Never mutates the original input and never throws on malformed data.
>  */
>
> export const VALIDATION_LIMITS = {
>   MAX_RAW_INPUT_CHARS: 5_000_000, // ~5 MB safety limit for raw JSON text
>   MAX_FILINGS_COUNT: 5_000, // Hard ceiling to protect browser memory
>   LARGE_DATASET_WARNING_THRESHOLD: 200, // Soft warning only (dataset still loads)
>   LONG_COMPANY_NAME_CHARS: 150, // Soft warning only
>   LONG_NOTE_CHARS: 500, // Soft warning only
>   MAX_WARNINGS: 50, // Cap rendered warnings + append one overflow summary
> };
>
> const NUMERIC_FIELDS = [
>   'revenue',
>   'profit',
>   'capital_inr',
>   'raised_inr',
>   'amount_inr',
>   'shares',
>   'shareholders',
> ];
>
> function isPlainObject(value) {
>   return typeof value === 'object' && value !== null && !Array.isArray(value);
> }
>
> /**
>  * Recursively clones plain objects and arrays so downstream layers
>  * cannot mutate the original input (including nested arrays like directors).
>  */
> function deepClone(value) {
>   if (Array.isArray(value)) {
>     return value.map(deepClone);
>   }
>   if (isPlainObject(value)) {
>     const copy = {};
>     for (const [key, val] of Object.entries(value)) {
>       copy[key] = deepClone(val);
>     }
>     return copy;
>   }
>   return value;
> }
>
> /**
>  * Validates raw JSON text or an already-parsed object.
>  *
>  * @param {string | object | null | undefined} input
>  * @returns {{
>  *   ok: boolean,
>  *   status: 'valid' | 'empty_filings' | 'error',
>  *   error: string | null,
>  *   warnings: Array<{ code: string, message: string }>,
>  *   data: { company: string, note: string | null, filings: Array<object> } | null
>  * }}
>  */
> export function validateFilingsInput(input) {
>   const warnings = [];
>   let suppressedWarnings = 0;
>
>   function addWarning(code, message) {
>     if (warnings.length < VALIDATION_LIMITS.MAX_WARNINGS) {
>       warnings.push({ code, message });
>     } else {
>       suppressedWarnings += 1;
>     }
>   }
>
>   function finalizeWarnings() {
>     if (suppressedWarnings > 0) {
>       return [
>         ...warnings,
>         {
>           code: 'WARNINGS_TRUNCATED',
>           message: `${suppressedWarnings} additional warning(s) were omitted to keep the output readable.`,
>         },
>       ];
>     }
>     return warnings;
>   }
>
>   // 1. Guard against completely empty input
>   if (input === null || input === undefined) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'No input provided. Please paste or upload a JSON dataset.',
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   let parsed = input;
>
>   // 2. If the input is a string (e.g., pasted or uploaded), check size and parse safely
>   if (typeof input === 'string') {
>     if (input.length > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
>       return {
>         ok: false,
>         status: 'error',
>         error:
>           'Input exceeds the 5 MB safety limit. Please provide a smaller JSON dataset.',
>         warnings: finalizeWarnings(),
>         data: null,
>       };
>     }
>
>     const trimmed = input.trim();
>     if (trimmed.length === 0) {
>       return {
>         ok: false,
>         status: 'error',
>         error: 'Input is empty. Please paste or upload a valid JSON dataset.',
>         warnings: finalizeWarnings(),
>         data: null,
>       };
>     }
>
>     try {
>       parsed = JSON.parse(trimmed);
>     } catch {
>       return {
>         ok: false,
>         status: 'error',
>         error:
>           'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.',
>         warnings: finalizeWarnings(),
>         data: null,
>       };
>     }
>   }
>
>   // 3. Top-level value must be a JSON object (not an array, number, string, or null)
>   if (!isPlainObject(parsed)) {
>     return {
>       ok: false,
>       status: 'error',
>       error:
>         'Expected a JSON object containing a company name and a "filings" list.',
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   // 4. The "filings" property must exist, be an array, and stay within extreme safety limit
>   if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'Missing required "filings" field in the JSON dataset.',
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   if (!Array.isArray(parsed.filings)) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'The "filings" field must be an array of filing records.',
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   if (parsed.filings.length > VALIDATION_LIMITS.MAX_FILINGS_COUNT) {
>     return {
>       ok: false,
>       status: 'error',
>       error: `Dataset exceeds the safety limit of ${VALIDATION_LIMITS.MAX_FILINGS_COUNT} filings (${parsed.filings.length} provided).`,
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   // 5. Read "company" safely (warn and fall back if missing/blank/non-string)
>   let company = 'Unnamed Company';
>   if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
>     company = parsed.company.trim();
>     if (company.length > VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS) {
>       addWarning(
>         'LONG_COMPANY_NAME',
>         `Company name is unusually long (${company.length} characters). Displayed with text wrapping.`
>       );
>     }
>   } else {
>     addWarning(
>       'MISSING_COMPANY_NAME',
>       'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.'
>     );
>   }
>
>   // 6. Read optional "note" safely
>   let note = null;
>   if (parsed.note !== undefined && parsed.note !== null) {
>     if (typeof parsed.note === 'string') {
>       const trimmedNote = parsed.note.trim();
>       if (trimmedNote.length > 0) {
>         note = trimmedNote;
>         if (note.length > VALIDATION_LIMITS.LONG_NOTE_CHARS) {
>           addWarning(
>             'LONG_NOTE',
>             `Dataset note is unusually long (${note.length} characters). Displayed with text wrapping.`
>           );
>         }
>       }
>     } else {
>       addWarning(
>         'INVALID_NOTE_FIELD',
>         'The top-level "note" field is not text and was ignored.'
>       );
>     }
>   }
>
>   // 7. Valid dataset with an explicitly empty filings array -> empty_filings state
>   if (parsed.filings.length === 0) {
>     return {
>       ok: true,
>       status: 'empty_filings',
>       error: null,
>       warnings: finalizeWarnings(),
>       data: {
>         company,
>         note,
>         filings: [],
>       },
>     };
>   }
>
>   // 8. Inspect and deep-clone each entry inside "filings"
>   const validFilings = [];
>
>   parsed.filings.forEach((entry, index) => {
>     if (!isPlainObject(entry)) {
>       addWarning(
>         'INVALID_FILING_ENTRY',
>         `Skipped filing at index ${index} because it is not a valid JSON object.`
>       );
>       return;
>     }
>
>     const label =
>       typeof entry.id === 'string' && entry.id.trim().length > 0
>         ? `Filing ${entry.id.trim()} (index ${index})`
>         : `Filing at index ${index}`;
>
>     const missingFields = [];
>     if (typeof entry.id !== 'string' || entry.id.trim().length === 0) {
>       missingFields.push('id');
>     }
>     if (typeof entry.form !== 'string' || entry.form.trim().length === 0) {
>       missingFields.push('form');
>     }
>     if (typeof entry.filed !== 'string' || entry.filed.trim().length === 0) {
>       missingFields.push('filed');
>     }
>
>     if (missingFields.length > 0) {
>       addWarning(
>         'INCOMPLETE_FILING_ENTRY',
>         `${label} is missing expected field(s): ${missingFields.join(', ')}.`
>       );
>     }
>
>     // Check financial_year: null is valid for event filings; otherwise must be a non-empty string
>     if (
>       Object.prototype.hasOwnProperty.call(entry, 'financial_year') &&
>       entry.financial_year !== undefined &&
>       entry.financial_year !== null
>     ) {
>       if (
>         typeof entry.financial_year !== 'string' ||
>         entry.financial_year.trim().length === 0
>       ) {
>         addWarning(
>           'INVALID_FINANCIAL_YEAR',
>           `${label} has an invalid "financial_year" value (expected a non-empty string or null).`
>         );
>       }
>     }
>
>     // Check directors: when present, must be an array of non-empty strings
>     if (
>       Object.prototype.hasOwnProperty.call(entry, 'directors') &&
>       entry.directors !== undefined
>     ) {
>       const validDirectorsArray =
>         Array.isArray(entry.directors) &&
>         entry.directors.every(
>           (name) => typeof name === 'string' && name.trim().length > 0
>         );
>
>       if (!validDirectorsArray) {
>         addWarning(
>           'INVALID_DIRECTORS_FIELD',
>           `${label} has an invalid "directors" field (expected a list of director names).`
>         );
>       }
>     }
>
>     // Check known numeric fields from the filings schema
>     for (const field of NUMERIC_FIELDS) {
>       if (
>         Object.prototype.hasOwnProperty.call(entry, field) &&
>         entry[field] !== undefined
>       ) {
>         const value = entry[field];
>         if (typeof value !== 'number' || !Number.isFinite(value)) {
>           addWarning(
>             'INVALID_NUMERIC_FIELD',
>             `${label} has a non-numeric or invalid value for "${field}".`
>           );
>         }
>       }
>     }
>
>     validFilings.push(deepClone(entry));
>   });
>
>   // 9. If filings was non-empty but every entry was invalid -> error (not empty_filings)
>   if (validFilings.length === 0) {
>     return {
>       ok: false,
>       status: 'error',
>       error: 'None of the entries in "filings" were valid JSON objects.',
>       warnings: finalizeWarnings(),
>       data: null,
>     };
>   }
>
>   // 10. Soft informational warning for normal large datasets (still loaded in full)
>   if (validFilings.length > VALIDATION_LIMITS.LARGE_DATASET_WARNING_THRESHOLD) {
>     addWarning(
>       'LARGE_DATASET',
>       `Large dataset detected (${validFilings.length} filings). All records were loaded.`
>     );
>   }
>
>   return {
>     ok: true,
>     status: 'valid',
>     error: null,
>     warnings: finalizeWarnings(),
>     data: {
>       company,
>       note,
>       filings: validFilings,
>     },
>   };
> }
>
>
>
>
>
>
>
>
> import { describe, it, expect } from 'vitest';
> import { validateFilingsInput, VALIDATION_LIMITS } from '../validate';
> import sampleFilings from '../../data/filings.json';
>
> describe('validateFilingsInput', () => {
>   it('accepts the original filings.json object with zero warnings', () => {
>     const result = validateFilingsInput(sampleFilings);
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.error).toBeNull();
>     expect(result.warnings).toHaveLength(0);
>     expect(result.data.company).toBe('Tarangini Packaging Private Limited');
>     expect(result.data.note).toBe('This company and every figure are made up.');
>     expect(result.data.filings).toHaveLength(19);
>   });
>
>   it('accepts a valid raw JSON string', () => {
>     const result = validateFilingsInput(JSON.stringify(sampleFilings));
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.warnings).toHaveLength(0);
>     expect(result.data.filings).toHaveLength(19);
>   });
>
>   it('deep-clones filings so mutating output (including nested directors) does not alter original data', () => {
>     const originalCopy = JSON.parse(JSON.stringify(sampleFilings));
>     const result = validateFilingsInput(originalCopy);
>
>     result.data.filings[0].form = 'Tampered';
>     result.data.filings[0].directors.push('Injected Director');
>
>     expect(originalCopy.filings[0].form).toBe('Incorporation');
>     expect(originalCopy.filings[0].directors).toEqual([
>       'Meera Joshi',
>       'Arvind Rao',
>     ]);
>   });
>
>   it('rejects null, undefined, and empty/whitespace strings with clear messages', () => {
>     for (const emptyInput of [null, undefined]) {
>       const result = validateFilingsInput(emptyInput);
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/no input provided/i);
>       expect(result.data).toBeNull();
>     }
>
>     for (const blankString of ['', '   \n\t  ']) {
>       const result = validateFilingsInput(blankString);
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/input is empty/i);
>       expect(result.data).toBeNull();
>     }
>   });
>
>   it('rejects invalid JSON syntax without throwing', () => {
>     const result = validateFilingsInput('{ "company": "Broken", filings: [ }');
>
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/invalid json syntax/i);
>     expect(result.data).toBeNull();
>   });
>
>   it('rejects non-object top-level JSON values with the expected-object error message', () => {
>     for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
>       const result = validateFilingsInput(badInput);
>
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/expected a json object/i);
>       expect(result.data).toBeNull();
>     }
>   });
>
>   it('rejects datasets where "filings" is missing or not an array', () => {
>     const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
>     expect(missing.ok).toBe(false);
>     expect(missing.status).toBe('error');
>     expect(missing.error).toMatch(/missing required "filings"/i);
>
>     const notArray = validateFilingsInput({
>       company: 'Acme Pvt Ltd',
>       filings: 'none',
>     });
>     expect(notArray.ok).toBe(false);
>     expect(notArray.status).toBe('error');
>     expect(notArray.error).toMatch(/must be an array/i);
>   });
>
>   it('handles valid empty filings array as empty_filings (not an error)', () => {
>     const result = validateFilingsInput({
>       company: 'New Venture Private Limited',
>       filings: [],
>     });
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('empty_filings');
>     expect(result.error).toBeNull();
>     expect(result.data.company).toBe('New Venture Private Limited');
>     expect(result.data.note).toBeNull();
>     expect(result.data.filings).toEqual([]);
>   });
>
>   it('returns an error (NOT empty_filings) when filings is non-empty but every entry is invalid', () => {
>     const result = validateFilingsInput({
>       company: 'Corrupt Data Pvt Ltd',
>       filings: [null, 'bad row', 42, ['nested array']],
>     });
>
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/none of the entries in "filings"/i);
>     expect(result.data).toBeNull();
>     expect(
>       result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
>     ).toHaveLength(4);
>   });
>
>   it('falls back safely with a warning when company name is missing, blank, or non-string', () => {
>     const baseFiling = {
>       id: 'S1001',
>       form: 'Incorporation',
>       filed: '2016-07-11',
>       financial_year: null,
>     };
>
>     for (const badCompany of [undefined, '', '   ', 12345, null]) {
>       const result = validateFilingsInput({
>         company: badCompany,
>         filings: [baseFiling],
>       });
>
>       expect(result.ok).toBe(true);
>       expect(result.status).toBe('valid');
>       expect(result.data.company).toBe('Unnamed Company');
>       expect(
>         result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')
>       ).toBe(true);
>     }
>   });
>
>   it('handles non-string, blank, and very long top-level note fields safely', () => {
>     const baseFiling = {
>       id: 'S1001',
>       form: 'Incorporation',
>       filed: '2016-07-11',
>       financial_year: null,
>     };
>
>     const nonStringNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: { text: 'wrong type' },
>       filings: [baseFiling],
>     });
>     expect(nonStringNote.ok).toBe(true);
>     expect(nonStringNote.data.note).toBeNull();
>     expect(
>       nonStringNote.warnings.some((w) => w.code === 'INVALID_NOTE_FIELD')
>     ).toBe(true);
>
>     const blankNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: '   ',
>       filings: [baseFiling],
>     });
>     expect(blankNote.data.note).toBeNull();
>     expect(blankNote.warnings).toHaveLength(0);
>
>     const longNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: 'N'.repeat(VALIDATION_LIMITS.LONG_NOTE_CHARS + 50),
>       filings: [baseFiling],
>     });
>     expect(longNote.ok).toBe(true);
>     expect(longNote.data.note).toHaveLength(
>       VALIDATION_LIMITS.LONG_NOTE_CHARS + 50
>     );
>     expect(longNote.warnings.some((w) => w.code === 'LONG_NOTE')).toBe(true);
>   });
>
>   it('skips non-object items inside filings with a warning and keeps valid ones', () => {
>     const result = validateFilingsInput({
>       company: 'Mixed Data Pvt Ltd',
>       filings: [
>         null,
>         'corrupt row',
>         {
>           id: 'S1001',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>         },
>       ],
>     });
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(
>       result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
>     ).toHaveLength(2);
>   });
>
>   it('independently detects missing id, form, and filed fields', () => {
>     const missingId = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ form: 'Accounts', filed: '2024-10-30' }],
>     });
>     expect(missingId.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/\bid\b/),
>       })
>     );
>
>     const missingForm = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ id: 'S1', filed: '2024-10-30' }],
>     });
>     expect(missingForm.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/\bform\b/),
>       })
>     );
>
>     const missingFiled = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ id: 'S1', form: 'Accounts' }],
>     });
>     expect(missingFiled.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/\bfiled\b/),
>       })
>     );
>   });
>
>   it('warns on invalid numeric fields while allowing valid zero and negative numbers', () => {
>     const validZeroAndNeg = validateFilingsInput({
>       company: 'Valid Numbers Pvt Ltd',
>       filings: [
>         {
>           id: 'S1014',
>           form: 'Accounts',
>           filed: '2017-10-28',
>           financial_year: '2016-17',
>           unit: 'rupees',
>           revenue: 0,
>           profit: -310000,
>         },
>       ],
>     });
>     expect(validZeroAndNeg.warnings).toHaveLength(0);
>
>     const badNumbers = validateFilingsInput({
>       company: 'Bad Numbers Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '2023-24',
>           unit: 'lakhs',
>           revenue: '184.5',
>           profit: null,
>         },
>         {
>           id: 'S2',
>           form: 'Loan registered',
>           filed: '2024-01-10',
>           financial_year: null,
>           amount_inr: Infinity,
>           shareholders: '5',
>           capital_inr: Number.NaN,
>         },
>       ],
>     });
>
>     const numericWarnings = badNumbers.warnings.filter(
>       (w) => w.code === 'INVALID_NUMERIC_FIELD'
>     );
>     expect(numericWarnings).toHaveLength(5);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/revenue/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/profit/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/amount_inr/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/shareholders/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/capital_inr/);
>   });
>
>   it('warns on invalid financial_year values while accepting null and non-empty strings', () => {
>     const result = validateFilingsInput({
>       company: 'FY Check Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: 2024,
>         },
>         {
>           id: 'S2',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '   ',
>         },
>       ],
>     });
>
>     const fyWarnings = result.warnings.filter(
>       (w) => w.code === 'INVALID_FINANCIAL_YEAR'
>     );
>     expect(fyWarnings).toHaveLength(2);
>   });
>
>   it('warns on invalid directors field (non-array or non-string entries)', () => {
>     const result = validateFilingsInput({
>       company: 'Directors Check Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           directors: 'Meera Joshi',
>         },
>         {
>           id: 'S2',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           directors: ['Meera Joshi', 123],
>         },
>       ],
>     });
>
>     const dirWarnings = result.warnings.filter(
>       (w) => w.code === 'INVALID_DIRECTORS_FIELD'
>     );
>     expect(dirWarnings).toHaveLength(2);
>   });
>
>   it('loads normal large datasets (e.g., 250 filings) and long company names without rejecting them', () => {
>     const longCompany = 'A'.repeat(
>       VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS + 100
>     );
>     const manyFilings = Array.from({ length: 250 }, (_, i) => ({
>       id: `S${1000 + i}`,
>       form: 'Annual return',
>       filed: '2024-11-01',
>       financial_year: '2023-24',
>       shareholders: 2,
>     }));
>
>     const result = validateFilingsInput({
>       company: longCompany,
>       filings: manyFilings,
>     });
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(250);
>     expect(result.warnings.some((w) => w.code === 'LONG_COMPANY_NAME')).toBe(
>       true
>     );
>     expect(result.warnings.some((w) => w.code === 'LARGE_DATASET')).toBe(true);
>   });
>
>   it('rejects extreme inputs exceeding the raw text size limit', () => {
>     const oversizedRaw = 'x'.repeat(VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS + 1);
>     const result = validateFilingsInput(oversizedRaw);
>
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/5 MB safety limit/i);
>     expect(result.data).toBeNull();
>   });
>
>   it('rejects extreme datasets exceeding the maximum filings safety limit', () => {
>     const extremeFilings = Array.from(
>       { length: VALIDATION_LIMITS.MAX_FILINGS_COUNT + 1 },
>       () => ({
>         id: 'S1',
>         form: 'Annual return',
>         filed: '2024-11-01',
>         financial_year: '2023-24',
>       })
>     );
>
>     const result = validateFilingsInput({
>       company: 'Huge Corp Pvt Ltd',
>       filings: extremeFilings,
>     });
>
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/safety limit/i);
>     expect(result.data).toBeNull();
>   });
>
>   it('caps warnings at MAX_WARNINGS and appends a single truncation summary', () => {
>     const noisyFilings = [
>       ...Array.from({ length: VALIDATION_LIMITS.MAX_WARNINGS + 25 }, () => 'bad'),
>       {
>         id: 'S1001',
>         form: 'Incorporation',
>         filed: '2016-07-11',
>         financial_year: null,
>       },
>     ];
>
>     const result = validateFilingsInput({
>       company: 'Noisy Data Pvt Ltd',
>       filings: noisyFilings,
>     });
>
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(result.warnings).toHaveLength(VALIDATION_LIMITS.MAX_WARNINGS + 1);
>     const lastWarning = result.warnings[result.warnings.length - 1];
>     expect(lastWarning.code).toBe('WARNINGS_TRUNCATED');
>     expect(lastWarning.message).toMatch(/25 additional warning/);
>   });
> });
>

now check again both of the codes ad let me know if its better this time

---

### 🤖 claude-sonnet-5-6

I'll run the new validator on the cases that failed last time, plus a few aimed at the new code.

Two of the new problems come from the deep copy, so I'll check that the simpler replacement really fixes both before suggesting it.

Yes, it's clearly better. The junk-only list is now an error, text numbers are flagged, and there are limits on large input. I'd make two more code fixes before moving on.

**1. **`deepClone`** adds two new bugs.**

- A deeply nested value inside a filing (only 40,000 characters) crashed the validator with `Maximum call stack size exceeded`, which breaks your "never throws" promise.
- A key named `__proto__` can slip in a hidden value. My test gave no warnings, yet the filing's `revenue` read as `"999"`.

Both went away in my copy when I replaced `validFilings.push(deepClone(entry))` with this and no longer used `deepClone`:

```js
const copy = { ...entry };
if (Array.isArray(copy.directors)) copy.directors = [...copy.directors];
validFilings.push(copy);
```

**2. Missing values in Accounts still pass silently.** An Accounts entry with no `financial_year`, or no `revenue` and `profit`, gets zero warnings. Missing is fine for event filings, but not here. Warn when an Accounts or Annual return entry has a `null` or absent `financial_year`, and when an Accounts entry has no `revenue` or `profit`.

**Smaller points**

- "All records were loaded" still appears when a row was skipped, "Displayed with text wrapping" still promises UI behaviour, and a numeric `id` is still called "missing".
- After 50 warnings, later ones are dropped, including `LARGE_DATASET`. Since you want the page to show the actual issue count, also return `totalWarnings: warnings.length + suppressedWarnings` rather than counting the array.

**Tests**

These are much stronger. They now check `id`, `form` and `filed` separately, check *why* bad input is rejected, and cover the note warning, copying and limits. I reviewed them by reading and didn't run the test file this time, so run `npm test`; you should see 20 tests. Add one each for deep nesting, `__proto__` and the missing Accounts values.

After the two fixes and a green test run, I'd call this layer done and move on. The smaller points won't block you.

---

### 👤 User

**Attachment: Attachment** (txt · 21.5 KB)

> **Extracted content**
>
> import { describe, it, expect } from 'vitest';
> import { validateFilingsInput, VALIDATION_LIMITS } from '../validate';
> import sampleFilings from '../../data/filings.json';
> 
> describe('validateFilingsInput', () => {
>   it('accepts the original filings.json object with zero warnings', () => {
>     const result = validateFilingsInput(sampleFilings);
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.error).toBeNull();
>     expect(result.warnings).toHaveLength(0);
>     expect(result.totalWarnings).toBe(0);
>     expect(result.data.company).toBe('Tarangini Packaging Private Limited');
>     expect(result.data.note).toBe('This company and every figure are made up.');
>     expect(result.data.filings).toHaveLength(19);
>   });
> 
>   it('accepts a valid raw JSON string', () => {
>     const result = validateFilingsInput(JSON.stringify(sampleFilings));
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.warnings).toHaveLength(0);
>     expect(result.totalWarnings).toBe(0);
>     expect(result.data.filings).toHaveLength(19);
>   });
> 
>   it('clones filings safely so mutating output (including nested directors) does not alter original data', () => {
>     const originalCopy = JSON.parse(JSON.stringify(sampleFilings));
>     const result = validateFilingsInput(originalCopy);
> 
>     result.data.filings[0].form = 'Tampered';
>     result.data.filings[0].directors.push('Injected Director');
> 
>     expect(originalCopy.filings[0].form).toBe('Incorporation');
>     expect(originalCopy.filings[0].directors).toEqual([
>       'Meera Joshi',
>       'Arvind Rao',
>     ]);
>   });
> 
>   it('handles deeply nested objects inside a filing without a stack overflow', () => {
>     const deepRoot = {};
>     let cursor = deepRoot;
>     for (let i = 0; i < 6000; i += 1) {
>       cursor.nested = {};
>       cursor = cursor.nested;
>     }
>     cursor.leaf = 'bottom';
> 
>     const result = validateFilingsInput({
>       company: 'Deep Nest Pvt Ltd',
>       filings: [
>         {
>           id: 'S1001',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           extra: deepRoot,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings[0].extra).not.toBe(deepRoot);
> 
>     let clonedCursor = result.data.filings[0].extra;
>     for (let i = 0; i < 6000; i += 1) {
>       clonedCursor = clonedCursor.nested;
>     }
>     expect(clonedCursor.leaf).toBe('bottom');
>   });
> 
>   it('handles a filing containing a __proto__ property safely without prototype pollution', () => {
>     const rawJson = JSON.stringify({
>       company: 'Proto Safety Pvt Ltd',
>       filings: [
>         JSON.parse(
>           '{"id":"S1001","form":"Incorporation","filed":"2016-07-11","financial_year":null,"directors":["Meera Joshi"],"__proto__":{"polluted":true}}'
>         ),
>       ],
>     });
> 
>     const result = validateFilingsInput(rawJson);
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     const filing = result.data.filings[0];
>     expect(Object.prototype.polluted).toBeUndefined();
>     expect(filing.polluted).toBeUndefined();
>     expect(Object.getPrototypeOf(filing)).toBe(Object.prototype);
>     expect(Object.prototype.hasOwnProperty.call(filing, '__proto__')).toBe(
>       false
>     );
>     expect(filing.directors).toEqual(['Meera Joshi']);
>   });
> 
>   it('rejects null, undefined, and empty/whitespace strings with clear messages', () => {
>     for (const emptyInput of [null, undefined]) {
>       const result = validateFilingsInput(emptyInput);
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/no input provided/i);
>       expect(result.totalWarnings).toBe(0);
>       expect(result.data).toBeNull();
>     }
> 
>     for (const blankString of ['', '   \n\t  ']) {
>       const result = validateFilingsInput(blankString);
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/input is empty/i);
>       expect(result.totalWarnings).toBe(0);
>       expect(result.data).toBeNull();
>     }
>   });
> 
>   it('rejects invalid JSON syntax without throwing', () => {
>     const result = validateFilingsInput('{ "company": "Broken", filings: [ }');
> 
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/invalid json syntax/i);
>     expect(result.totalWarnings).toBe(0);
>     expect(result.data).toBeNull();
>   });
> 
>   it('rejects non-object top-level JSON values with the expected-object error message', () => {
>     for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
>       const result = validateFilingsInput(badInput);
> 
>       expect(result.ok).toBe(false);
>       expect(result.status).toBe('error');
>       expect(result.error).toMatch(/expected a json object/i);
>       expect(result.data).toBeNull();
>     }
>   });
> 
>   it('rejects datasets where "filings" is missing or not an array', () => {
>     const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
>     expect(missing.ok).toBe(false);
>     expect(missing.status).toBe('error');
>     expect(missing.error).toMatch(/missing required "filings"/i);
> 
>     const notArray = validateFilingsInput({
>       company: 'Acme Pvt Ltd',
>       filings: 'none',
>     });
>     expect(notArray.ok).toBe(false);
>     expect(notArray.status).toBe('error');
>     expect(notArray.error).toMatch(/must be an array/i);
>   });
> 
>   it('handles valid empty filings array as empty_filings (not an error)', () => {
>     const result = validateFilingsInput({
>       company: 'New Venture Private Limited',
>       filings: [],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('empty_filings');
>     expect(result.error).toBeNull();
>     expect(result.totalWarnings).toBe(0);
>     expect(result.data.company).toBe('New Venture Private Limited');
>     expect(result.data.note).toBeNull();
>     expect(result.data.filings).toEqual([]);
>   });
> 
>   it('returns an error (NOT empty_filings) when filings is non-empty but every entry is invalid', () => {
>     const result = validateFilingsInput({
>       company: 'Corrupt Data Pvt Ltd',
>       filings: [null, 'bad row', 42, ['nested array']],
>     });
> 
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/none of the entries in "filings"/i);
>     expect(result.data).toBeNull();
>     expect(result.totalWarnings).toBe(4);
>     expect(
>       result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
>     ).toHaveLength(4);
>   });
> 
>   it('falls back safely with a warning when company name is missing, blank, or non-string', () => {
>     const baseFiling = {
>       id: 'S1001',
>       form: 'Incorporation',
>       filed: '2016-07-11',
>       financial_year: null,
>     };
> 
>     for (const badCompany of [undefined, '', '   ', 12345, null]) {
>       const result = validateFilingsInput({
>         company: badCompany,
>         filings: [baseFiling],
>       });
> 
>       expect(result.ok).toBe(true);
>       expect(result.status).toBe('valid');
>       expect(result.data.company).toBe('Unnamed Company');
>       expect(
>         result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')
>       ).toBe(true);
>     }
>   });
> 
>   it('handles non-string, blank, and very long top-level note fields without promising UI wrapping', () => {
>     const baseFiling = {
>       id: 'S1001',
>       form: 'Incorporation',
>       filed: '2016-07-11',
>       financial_year: null,
>     };
> 
>     const nonStringNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: { text: 'wrong type' },
>       filings: [baseFiling],
>     });
>     expect(nonStringNote.ok).toBe(true);
>     expect(nonStringNote.data.note).toBeNull();
>     expect(
>       nonStringNote.warnings.some((w) => w.code === 'INVALID_NOTE_FIELD')
>     ).toBe(true);
> 
>     const blankNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: '   ',
>       filings: [baseFiling],
>     });
>     expect(blankNote.data.note).toBeNull();
>     expect(blankNote.warnings).toHaveLength(0);
> 
>     const longNote = validateFilingsInput({
>       company: 'Note Test Pvt Ltd',
>       note: 'N'.repeat(VALIDATION_LIMITS.LONG_NOTE_CHARS + 50),
>       filings: [baseFiling],
>     });
>     expect(longNote.ok).toBe(true);
>     expect(longNote.data.note).toHaveLength(
>       VALIDATION_LIMITS.LONG_NOTE_CHARS + 50
>     );
>     const longNoteWarning = longNote.warnings.find(
>       (w) => w.code === 'LONG_NOTE'
>     );
>     expect(longNoteWarning).toBeDefined();
>     expect(longNoteWarning.message).not.toMatch(/wrapping/i);
>   });
> 
>   it('skips non-object items inside filings with a warning and keeps valid ones', () => {
>     const result = validateFilingsInput({
>       company: 'Mixed Data Pvt Ltd',
>       filings: [
>         null,
>         'corrupt row',
>         {
>           id: 'S1001',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(result.totalWarnings).toBe(2);
>     expect(
>       result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
>     ).toHaveLength(2);
>   });
> 
>   it('distinguishes missing vs invalid id, form, and filed fields', () => {
>     const missingId = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ form: 'Incorporation', filed: '2024-10-30', financial_year: null }],
>     });
>     expect(missingId.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/missing.*\bid\b/i),
>       })
>     );
> 
>     const missingForm = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ id: 'S1', filed: '2024-10-30', financial_year: null }],
>     });
>     expect(missingForm.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/missing.*\bform\b/i),
>       })
>     );
> 
>     const missingFiled = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [{ id: 'S1', form: 'Incorporation', financial_year: null }],
>     });
>     expect(missingFiled.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INCOMPLETE_FILING_ENTRY',
>         message: expect.stringMatching(/missing.*\bfiled\b/i),
>       })
>     );
> 
>     const invalidTypes = validateFilingsInput({
>       company: 'Check Pvt Ltd',
>       filings: [
>         {
>           id: 1001,
>           form: '   ',
>           filed: 20241030,
>           financial_year: null,
>         },
>       ],
>     });
>     expect(
>       invalidTypes.warnings.some((w) => w.code === 'INCOMPLETE_FILING_ENTRY')
>     ).toBe(false);
>     expect(invalidTypes.warnings).toContainEqual(
>       expect.objectContaining({
>         code: 'INVALID_FILING_FIELD',
>         message: expect.stringMatching(/\bid\b.*\bform\b.*\bfiled\b/),
>       })
>     );
>   });
> 
>   it('warns when financial_year is missing or null in Accounts and Annual return filings without mutating records', () => {
>     const result = validateFilingsInput({
>       company: 'Missing FY Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           unit: 'lakhs',
>           revenue: 100,
>           profit: 10,
>         },
>         {
>           id: 'S2',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: null,
>           unit: 'lakhs',
>           revenue: 100,
>           profit: 10,
>         },
>         {
>           id: 'S3',
>           form: 'Annual return',
>           filed: '2024-11-28',
>           shareholders: 2,
>         },
>         {
>           id: 'S4',
>           form: 'Annual return',
>           filed: '2024-11-28',
>           financial_year: null,
>           shareholders: 2,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.data.filings).toHaveLength(4);
> 
>     const missingFyWarnings = result.warnings.filter(
>       (w) => w.code === 'MISSING_FINANCIAL_YEAR'
>     );
>     expect(missingFyWarnings).toHaveLength(4);
> 
>     // Original data is preserved without inventing replacement values
>     expect('financial_year' in result.data.filings[0]).toBe(false);
>     expect(result.data.filings[1].financial_year).toBeNull();
>     expect('financial_year' in result.data.filings[2]).toBe(false);
>     expect(result.data.filings[3].financial_year).toBeNull();
>   });
> 
>   it('warns when revenue or profit is missing in Accounts filings without inventing values', () => {
>     const result = validateFilingsInput({
>       company: 'Incomplete Accounts Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '2023-24',
>           unit: 'lakhs',
>           profit: 12.5,
>         },
>         {
>           id: 'S2',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '2023-24',
>           unit: 'lakhs',
>           revenue: 120.0,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.data.filings).toHaveLength(2);
> 
>     const missingFields = result.warnings.filter(
>       (w) => w.code === 'MISSING_FINANCIAL_FIELD'
>     );
>     expect(missingFields).toHaveLength(2);
>     expect(missingFields[0].message).toMatch(/revenue/);
>     expect(missingFields[1].message).toMatch(/profit/);
> 
>     expect('revenue' in result.data.filings[0]).toBe(false);
>     expect('profit' in result.data.filings[1]).toBe(false);
>   });
> 
>   it('allows all event filing forms to have a null financial_year with zero warnings', () => {
>     const result = validateFilingsInput({
>       company: 'Events Only Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           directors: ['Meera Joshi', 'Arvind Rao'],
>           capital_inr: 100000,
>         },
>         {
>           id: 'S2',
>           form: 'Share allotment',
>           filed: '2019-02-15',
>           financial_year: null,
>           shares: 15000,
>           raised_inr: 4500000,
>         },
>         {
>           id: 'S3',
>           form: 'Loan registered',
>           filed: '2020-01-20',
>           financial_year: null,
>           lender: 'Sample Bank',
>           amount_inr: 12000000,
>         },
>         {
>           id: 'S4',
>           form: 'Director left',
>           filed: '2020-12-02',
>           financial_year: null,
>           name: 'Arvind Rao',
>         },
>         {
>           id: 'S5',
>           form: 'Director joined',
>           filed: '2020-12-02',
>           financial_year: null,
>           name: 'Farah Khan',
>         },
>         {
>           id: 'S6',
>           form: 'Loan repaid',
>           filed: '2023-06-30',
>           financial_year: null,
>           lender: 'Sample Bank',
>           amount_inr: 12000000,
>         },
>       ],
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.warnings).toHaveLength(0);
>     expect(result.totalWarnings).toBe(0);
>   });
> 
>   it('warns on invalid numeric fields while allowing valid zero and negative numbers', () => {
>     const validZeroAndNeg = validateFilingsInput({
>       company: 'Valid Numbers Pvt Ltd',
>       filings: [
>         {
>           id: 'S1014',
>           form: 'Accounts',
>           filed: '2017-10-28',
>           financial_year: '2016-17',
>           unit: 'rupees',
>           revenue: 0,
>           profit: -310000,
>         },
>       ],
>     });
>     expect(validZeroAndNeg.warnings).toHaveLength(0);
> 
>     const badNumbers = validateFilingsInput({
>       company: 'Bad Numbers Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '2023-24',
>           unit: 'lakhs',
>           revenue: '184.5',
>           profit: null,
>         },
>         {
>           id: 'S2',
>           form: 'Loan registered',
>           filed: '2024-01-10',
>           financial_year: null,
>           amount_inr: Infinity,
>           shareholders: '5',
>           capital_inr: Number.NaN,
>         },
>       ],
>     });
> 
>     const numericWarnings = badNumbers.warnings.filter(
>       (w) => w.code === 'INVALID_NUMERIC_FIELD'
>     );
>     expect(numericWarnings).toHaveLength(5);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/revenue/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/profit/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/amount_inr/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/shareholders/);
>     expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/capital_inr/);
>   });
> 
>   it('warns on invalid non-string financial_year values', () => {
>     const result = validateFilingsInput({
>       company: 'FY Check Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: 2024,
>           revenue: 100,
>           profit: 10,
>         },
>         {
>           id: 'S2',
>           form: 'Accounts',
>           filed: '2024-10-30',
>           financial_year: '   ',
>           revenue: 100,
>           profit: 10,
>         },
>       ],
>     });
> 
>     const fyWarnings = result.warnings.filter(
>       (w) => w.code === 'INVALID_FINANCIAL_YEAR'
>     );
>     expect(fyWarnings).toHaveLength(2);
>   });
> 
>   it('warns on invalid directors field (non-array or non-string entries)', () => {
>     const result = validateFilingsInput({
>       company: 'Directors Check Pvt Ltd',
>       filings: [
>         {
>           id: 'S1',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           directors: 'Meera Joshi',
>         },
>         {
>           id: 'S2',
>           form: 'Incorporation',
>           filed: '2016-07-11',
>           financial_year: null,
>           directors: ['Meera Joshi', 123],
>         },
>       ],
>     });
> 
>     const dirWarnings = result.warnings.filter(
>       (w) => w.code === 'INVALID_DIRECTORS_FIELD'
>     );
>     expect(dirWarnings).toHaveLength(2);
>   });
> 
>   it('loads normal large datasets accurately without claiming all records loaded when entries were skipped', () => {
>     const longCompany = 'A'.repeat(
>       VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS + 100
>     );
>     const manyFilings = [
>       'invalid-entry-1',
>       null,
>       ...Array.from({ length: 210 }, (_, i) => ({
>         id: `S${1000 + i}`,
>         form: 'Annual return',
>         filed: '2024-11-01',
>         financial_year: '2023-24',
>         shareholders: 2,
>       })),
>     ];
> 
>     const result = validateFilingsInput({
>       company: longCompany,
>       filings: manyFilings,
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(210);
> 
>     const companyWarning = result.warnings.find(
>       (w) => w.code === 'LONG_COMPANY_NAME'
>     );
>     expect(companyWarning).toBeDefined();
>     expect(companyWarning.message).not.toMatch(/wrapping/i);
> 
>     const largeWarning = result.warnings.find(
>       (w) => w.code === 'LARGE_DATASET'
>     );
>     expect(largeWarning).toBeDefined();
>     expect(largeWarning.message).toMatch(/210 valid filings loaded/i);
>     expect(largeWarning.message).toMatch(/2 invalid entries were skipped/i);
>     expect(largeWarning.message).not.toMatch(/all records were loaded/i);
>   });
> 
>   it('rejects extreme inputs exceeding the raw text size limit', () => {
>     const oversizedRaw = 'x'.repeat(VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS + 1);
>     const result = validateFilingsInput(oversizedRaw);
> 
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/5 MB safety limit/i);
>     expect(result.data).toBeNull();
>   });
> 
>   it('rejects extreme datasets exceeding the maximum filings safety limit', () => {
>     const extremeFilings = Array.from(
>       { length: VALIDATION_LIMITS.MAX_FILINGS_COUNT + 1 },
>       () => ({
>         id: 'S1',
>         form: 'Annual return',
>         filed: '2024-11-01',
>         financial_year: '2023-24',
>       })
>     );
> 
>     const result = validateFilingsInput({
>       company: 'Huge Corp Pvt Ltd',
>       filings: extremeFilings,
>     });
> 
>     expect(result.ok).toBe(false);
>     expect(result.status).toBe('error');
>     expect(result.error).toMatch(/safety limit/i);
>     expect(result.data).toBeNull();
>   });
> 
>   it('caps warnings at MAX_WARNINGS while reporting exact totalWarnings', () => {
>     const expectedTotal = VALIDATION_LIMITS.MAX_WARNINGS + 25;
>     const noisyFilings = [
>       ...Array.from({ length: expectedTotal }, () => 'bad'),
>       {
>         id: 'S1001',
>         form: 'Incorporation',
>         filed: '2016-07-11',
>         financial_year: null,
>       },
>     ];
> 
>     const result = validateFilingsInput({
>       company: 'Noisy Data Pvt Ltd',
>       filings: noisyFilings,
>     });
> 
>     expect(result.ok).toBe(true);
>     expect(result.status).toBe('valid');
>     expect(result.data.filings).toHaveLength(1);
>     expect(result.totalWarnings).toBe(expectedTotal);
>     expect(result.warnings).toHaveLength(VALIDATION_LIMITS.MAX_WARNINGS + 1);
>     const lastWarning = result.warnings[result.warnings.length - 1];
>     expect(lastWarning.code).toBe('WARNINGS_TRUNCATED');
>     expect(lastWarning.message).toMatch(/25 additional warning/);
>   });
> });
>

**Attachment: Attachment** (txt · 13.4 KB)

> **Extracted content**
>
> /**
>  * Layer 1: Input Validation
>  *
>  * Checks raw JSON strings or parsed objects before they enter the data engine.
>  * Based strictly on the actual fields and form names present in filings.json:
>  *   Top-level: { company, note, filings: [...] }
>  *   Financial-year forms: "Accounts", "Annual return"
>  *   Event forms (null financial_year allowed):
>  *     "Incorporation", "Share allotment", "Loan registered",
>  *     "Director left", "Director joined", "Loan repaid"
>  *
>  * Never mutates the original input, never invents replacement values,
>  * and never throws on malformed data.
>  */
> 
> export const VALIDATION_LIMITS = {
>   MAX_RAW_INPUT_CHARS: 5_000_000, // ~5 MB safety limit for raw JSON text
>   MAX_FILINGS_COUNT: 5_000, // Hard ceiling to protect browser memory
>   LARGE_DATASET_WARNING_THRESHOLD: 200, // Soft warning only (dataset still loads)
>   LONG_COMPANY_NAME_CHARS: 150, // Soft warning only
>   LONG_NOTE_CHARS: 500, // Soft warning only
>   MAX_WARNINGS: 50, // Cap displayed warnings + append one overflow summary
> };
> 
> const REQUIRED_STRING_FIELDS = ['id', 'form', 'filed'];
> 
> const FINANCIAL_YEAR_FORMS = new Set(['accounts', 'annual return']);
> 
> const ACCOUNTS_REQUIRED_NUMERIC_FIELDS = ['revenue', 'profit'];
> 
> const NUMERIC_FIELDS = [
>   'revenue',
>   'profit',
>   'capital_inr',
>   'raised_inr',
>   'amount_inr',
>   'shares',
>   'shareholders',
> ];
> 
> function isPlainObject(value) {
>   return typeof value === 'object' && value !== null && !Array.isArray(value);
> }
> 
> /**
>  * Iteratively clones plain objects and arrays so:
>  *   1. Deeply nested inputs cannot overflow the JavaScript call stack.
>  *   2. Nested arrays (such as "directors") are independent copies.
>  *   3. Dangerous "__proto__" own properties are skipped safely.
>  *   4. Circular in-memory references do not cause infinite loops.
>  */
> function safeClone(root) {
>   if (!Array.isArray(root) && !isPlainObject(root)) {
>     return root;
>   }
> 
>   const seen = new WeakMap();
>   const rootCopy = Array.isArray(root) ? [] : {};
>   seen.set(root, rootCopy);
> 
>   const stack = [{ source: root, target: rootCopy }];
> 
>   while (stack.length > 0) {
>     const { source, target } = stack.pop();
> 
>     if (Array.isArray(source)) {
>       for (let i = 0; i < source.length; i += 1) {
>         const val = source[i];
>         if (Array.isArray(val) || isPlainObject(val)) {
>           if (seen.has(val)) {
>             target[i] = seen.get(val);
>           } else {
>             const nextTarget = Array.isArray(val) ? [] : {};
>             seen.set(val, nextTarget);
>             target[i] = nextTarget;
>             stack.push({ source: val, target: nextTarget });
>           }
>         } else {
>           target[i] = val;
>         }
>       }
>     } else {
>       for (const key of Object.keys(source)) {
>         if (key === '__proto__') {
>           continue;
>         }
> 
>         const val = source[key];
>         let clonedVal = val;
> 
>         if (Array.isArray(val) || isPlainObject(val)) {
>           if (seen.has(val)) {
>             clonedVal = seen.get(val);
>           } else {
>             const nextTarget = Array.isArray(val) ? [] : {};
>             seen.set(val, nextTarget);
>             clonedVal = nextTarget;
>             stack.push({ source: val, target: nextTarget });
>           }
>         }
> 
>         Object.defineProperty(target, key, {
>           value: clonedVal,
>           enumerable: true,
>           writable: true,
>           configurable: true,
>         });
>       }
>     }
>   }
> 
>   return rootCopy;
> }
> 
> /**
>  * Validates raw JSON text or an already-parsed object.
>  *
>  * @param {string | object | null | undefined} input
>  * @returns {{
>  *   ok: boolean,
>  *   status: 'valid' | 'empty_filings' | 'error',
>  *   error: string | null,
>  *   warnings: Array<{ code: string, message: string }>,
>  *   totalWarnings: number,
>  *   data: { company: string, note: string | null, filings: Array<object> } | null
>  * }}
>  */
> export function validateFilingsInput(input) {
>   const warnings = [];
>   let totalWarnings = 0;
>   let suppressedWarnings = 0;
> 
>   function addWarning(code, message) {
>     totalWarnings += 1;
>     if (warnings.length < VALIDATION_LIMITS.MAX_WARNINGS) {
>       warnings.push({ code, message });
>     } else {
>       suppressedWarnings += 1;
>     }
>   }
> 
>   function finalizeWarnings() {
>     if (suppressedWarnings > 0) {
>       return [
>         ...warnings,
>         {
>           code: 'WARNINGS_TRUNCATED',
>           message: `${suppressedWarnings} additional warning(s) were omitted to keep the output readable.`,
>         },
>       ];
>     }
>     return warnings;
>   }
> 
>   function buildError(error) {
>     return {
>       ok: false,
>       status: 'error',
>       error,
>       warnings: finalizeWarnings(),
>       totalWarnings,
>       data: null,
>     };
>   }
> 
>   // 1. Guard against completely empty input
>   if (input === null || input === undefined) {
>     return buildError(
>       'No input provided. Please paste or upload a JSON dataset.'
>     );
>   }
> 
>   let parsed = input;
> 
>   // 2. If the input is a string (e.g., pasted or uploaded), check size and parse safely
>   if (typeof input === 'string') {
>     if (input.length > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
>       return buildError(
>         'Input exceeds the 5 MB safety limit. Please provide a smaller JSON dataset.'
>       );
>     }
> 
>     const trimmed = input.trim();
>     if (trimmed.length === 0) {
>       return buildError(
>         'Input is empty. Please paste or upload a valid JSON dataset.'
>       );
>     }
> 
>     try {
>       parsed = JSON.parse(trimmed);
>     } catch {
>       return buildError(
>         'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.'
>       );
>     }
>   }
> 
>   // 3. Top-level value must be a JSON object (not an array, number, string, or null)
>   if (!isPlainObject(parsed)) {
>     return buildError(
>       'Expected a JSON object containing a company name and a "filings" list.'
>     );
>   }
> 
>   // 4. The "filings" property must exist, be an array, and stay within extreme safety limit
>   if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
>     return buildError('Missing required "filings" field in the JSON dataset.');
>   }
> 
>   if (!Array.isArray(parsed.filings)) {
>     return buildError('The "filings" field must be an array of filing records.');
>   }
> 
>   if (parsed.filings.length > VALIDATION_LIMITS.MAX_FILINGS_COUNT) {
>     return buildError(
>       `Dataset exceeds the safety limit of ${VALIDATION_LIMITS.MAX_FILINGS_COUNT} filings (${parsed.filings.length} provided).`
>     );
>   }
> 
>   // 5. Read "company" safely (warn and fall back if missing/blank/non-string)
>   let company = 'Unnamed Company';
>   if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
>     company = parsed.company.trim();
>     if (company.length > VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS) {
>       addWarning(
>         'LONG_COMPANY_NAME',
>         `Company name is unusually long (${company.length} characters).`
>       );
>     }
>   } else {
>     addWarning(
>       'MISSING_COMPANY_NAME',
>       'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.'
>     );
>   }
> 
>   // 6. Read optional "note" safely
>   let note = null;
>   if (parsed.note !== undefined && parsed.note !== null) {
>     if (typeof parsed.note === 'string') {
>       const trimmedNote = parsed.note.trim();
>       if (trimmedNote.length > 0) {
>         note = trimmedNote;
>         if (note.length > VALIDATION_LIMITS.LONG_NOTE_CHARS) {
>           addWarning(
>             'LONG_NOTE',
>             `Dataset note is unusually long (${note.length} characters).`
>           );
>         }
>       }
>     } else {
>       addWarning(
>         'INVALID_NOTE_FIELD',
>         'The top-level "note" field is not text and was ignored.'
>       );
>     }
>   }
> 
>   // 7. Valid dataset with an explicitly empty filings array -> empty_filings state
>   if (parsed.filings.length === 0) {
>     return {
>       ok: true,
>       status: 'empty_filings',
>       error: null,
>       warnings: finalizeWarnings(),
>       totalWarnings,
>       data: {
>         company,
>         note,
>         filings: [],
>       },
>     };
>   }
> 
>   // 8. Inspect and safely clone each entry inside "filings"
>   const validFilings = [];
>   let skippedEntries = 0;
> 
>   parsed.filings.forEach((entry, index) => {
>     if (!isPlainObject(entry)) {
>       skippedEntries += 1;
>       addWarning(
>         'INVALID_FILING_ENTRY',
>         `Skipped filing at index ${index} because it is not a valid JSON object.`
>       );
>       return;
>     }
> 
>     const label =
>       typeof entry.id === 'string' && entry.id.trim().length > 0
>         ? `Filing ${entry.id.trim()} (index ${index})`
>         : `Filing at index ${index}`;
> 
>     // Distinguish missing (absent/undefined/null) vs invalid (wrong type or blank string)
>     const missingFields = [];
>     const invalidFields = [];
> 
>     for (const field of REQUIRED_STRING_FIELDS) {
>       const hasField = Object.prototype.hasOwnProperty.call(entry, field);
>       const value = hasField ? entry[field] : undefined;
> 
>       if (!hasField || value === undefined || value === null) {
>         missingFields.push(field);
>       } else if (typeof value !== 'string' || value.trim().length === 0) {
>         invalidFields.push(field);
>       }
>     }
> 
>     if (missingFields.length > 0) {
>       addWarning(
>         'INCOMPLETE_FILING_ENTRY',
>         `${label} is missing expected field(s): ${missingFields.join(', ')}.`
>       );
>     }
> 
>     if (invalidFields.length > 0) {
>       addWarning(
>         'INVALID_FILING_FIELD',
>         `${label} has an invalid or blank value for field(s): ${invalidFields.join(
>           ', '
>         )} (expected a non-empty string).`
>       );
>     }
> 
>     const formName =
>       typeof entry.form === 'string' ? entry.form.trim() : '';
>     const normalizedForm = formName.toLowerCase();
>     const requiresFinancialYear = FINANCIAL_YEAR_FORMS.has(normalizedForm);
>     const isAccounts = normalizedForm === 'accounts';
> 
>     // Check financial_year:
>     // - Accounts and Annual return require a non-empty string financial_year
>     // - Event filings may have null or omitted financial_year
>     const hasFy =
>       Object.prototype.hasOwnProperty.call(entry, 'financial_year') &&
>       entry.financial_year !== undefined;
> 
>     if (!hasFy || entry.financial_year === null) {
>       if (requiresFinancialYear) {
>         const reason = !hasFy ? 'missing' : 'null';
>         addWarning(
>           'MISSING_FINANCIAL_YEAR',
>           `${label} (${formName}) has a ${reason} "financial_year" value.`
>         );
>       }
>     } else if (
>       typeof entry.financial_year !== 'string' ||
>       entry.financial_year.trim().length === 0
>     ) {
>       addWarning(
>         'INVALID_FINANCIAL_YEAR',
>         `${label} has an invalid "financial_year" value (expected a non-empty string${
>           requiresFinancialYear ? '' : ' or null'
>         }).`
>       );
>     }
> 
>     // For Accounts entries, warn if revenue or profit is missing (do not invent values)
>     if (isAccounts) {
>       for (const field of ACCOUNTS_REQUIRED_NUMERIC_FIELDS) {
>         const hasField =
>           Object.prototype.hasOwnProperty.call(entry, field) &&
>           entry[field] !== undefined;
>         if (!hasField) {
>           addWarning(
>             'MISSING_FINANCIAL_FIELD',
>             `${label} (${formName}) is missing expected "${field}" field.`
>           );
>         }
>       }
>     }
> 
>     // Check directors: when present, must be an array of non-empty strings
>     if (
>       Object.prototype.hasOwnProperty.call(entry, 'directors') &&
>       entry.directors !== undefined
>     ) {
>       const validDirectorsArray =
>         Array.isArray(entry.directors) &&
>         entry.directors.every(
>           (name) => typeof name === 'string' && name.trim().length > 0
>         );
> 
>       if (!validDirectorsArray) {
>         addWarning(
>           'INVALID_DIRECTORS_FIELD',
>           `${label} has an invalid "directors" field (expected a list of director names).`
>         );
>       }
>     }
> 
>     // Check known numeric fields from the filings schema when present
>     for (const field of NUMERIC_FIELDS) {
>       if (
>         Object.prototype.hasOwnProperty.call(entry, field) &&
>         entry[field] !== undefined
>       ) {
>         const value = entry[field];
>         if (typeof value !== 'number' || !Number.isFinite(value)) {
>           addWarning(
>             'INVALID_NUMERIC_FIELD',
>             `${label} has a non-numeric or invalid value for "${field}".`
>           );
>         }
>       }
>     }
> 
>     validFilings.push(safeClone(entry));
>   });
> 
>   // 9. If filings was non-empty but every entry was invalid -> error (not empty_filings)
>   if (validFilings.length === 0) {
>     return buildError('None of the entries in "filings" were valid JSON objects.');
>   }
> 
>   // 10. Soft informational warning for normal large datasets
>   if (validFilings.length > VALIDATION_LIMITS.LARGE_DATASET_WARNING_THRESHOLD) {
>     const skippedNote =
>       skippedEntries > 0
>         ? `; ${skippedEntries} invalid ${
>             skippedEntries === 1 ? 'entry was' : 'entries were'
>           } skipped`
>         : '';
>     addWarning(
>       'LARGE_DATASET',
>       `Large dataset detected (${validFilings.length} valid filings loaded${skippedNote}).`
>     );
>   }
> 
>   return {
>     ok: true,
>     status: 'valid',
>     error: null,
>     warnings: finalizeWarnings(),
>     totalWarnings,
>     data: {
>       company,
>       note,
>       filings: validFilings,
>     },
>   };
> }
>

now its the final updated codes check it ... i am about to finalize it and mode forward with my project

---

### 🤖 claude-sonnet-5-6

I'll check the two things that can't be judged by eye: the new clone function, and whether the deep-nesting test can actually fail.

---

### 👤 User

Continue

---

### 🤖 claude-sonnet-5-6

**Yes, you can finalise this layer.** I found nothing that needs fixing first, and the problems I raised last time are addressed.

I ran the new `safeClone` on its own: it handled 100,000 levels of nesting and ignored the hidden `__proto__` value. Your deep-nesting test is also a real one, because the old recursive copy fails it.

I checked the rest by reading, and didn't run your test file. Before committing, run `npm test` and confirm that all 25 tests pass, including the ones that use `filings.json`.

`safeClone` is longer than your data needs, since `directors` is the only nested field you use. It works, so I'd keep it, but be ready to explain it in one line: "It copies each filing without recursion, so a deeply nested file can't crash it."

Take these into Layer 2:

- **Financial year:** only work it out from the filing date for event filings. The `normalize.js` in your chat PDF does it for every form, including Accounts and Annual return, where it can give the wrong year.
- **Unknown form names:** a typo such as `"Account"` currently passes with no warning and skips the Accounts checks, so flag any form you don't recognise.
- **Units and dates:** your validator doesn't check these, so Layer 2 must flag anything it can't read.

---

### 👤 User

**Attachment: filesure-project.zip** (41.0 MB)

**Attachment: Screenshot 2026-12-29 200139.png** (image/png · 228.3 KB)

**Attachment: Screenshot 2026-12-29 200146.png** (image/png · 232.3 KB)

**Attachment: Screenshot 2026-12-29 200153.png** (image/png · 256.6 KB)

**Attachment: Screenshot 2026-12-29 200158.png** (image/png · 234.7 KB)

**Attachment: Screenshot 2026-12-29 200205.png** (image/png · 265.1 KB)

**Attachment: Screenshot 2026-12-29 200211.png** (image/png · 248.5 KB)

**Attachment: Screenshot 2026-12-29 200218.png** (image/png · 255.3 KB)

**Attachment: Screenshot 2026-12-29 200224.png** (image/png · 271.0 KB)

**Attachment: Screenshot 2026-12-29 200230.png** (image/png · 301.8 KB)

**Attachment: Screenshot_2026_1228_180935.jpg.jpeg** (image/jpeg · 873.6 KB)

iske andar acche se dekh thode se issues hai ui formating k ... mujhe phone aur laptop dono me chalana hai iss web page ko .... abhi toh mai laptop p khol raha hu toh sabkuch kafi chota chota dikh raha h which is not pleasing to watch ... also dekh kuch problems hai toh usko solve krr ui me ... proper formating krr k mujhe sab files jinme changes hai unke codes de ..... somewhat abhi aisa dikh raha hai jisa maine picture upload kiya hu .... isme ek issue y bhi h that this website is not full screen ... width wise full screen nahi h end to end edge to edge ... aur bhi agar kuch issues hai toh vo bhi solve krr and mujhe best page bana k de .... for reference mujhe kya chahiye i am also uploading the requirement screenshot

---

### 🤖 claude-sonnet-5-6

Pehle tumhara code kholke dekhta hoon ki chhota aur narrow kyun dikh raha hai, phir fix karta hoon.

Ek badi wajah mil gayi: screenshot mein Chrome ka zoom-out icon dikh raha hai. Ab code ke fixes kar raha hoon.

Maine UI fixes kar diye hain. Changed files `filesure-ui-fixes.zip` mein hain.

**Pehle ye karo:** laptop par `Ctrl + 0` dabao. Address bar mein zoom-out icon dikh raha hai, isliye bhi sab chhota lag raha hai.

**Kya badla:**

- Header aur content ab poori width lete hain (side mein thoda padding hai).
- Badi screens par text aur spacing bade honge, aur 10–11px wala chhota text bhi bada kar diya.
- Phone par section links (Overview, Trends waghera) ab dikhenge aur side mein swipe honge.
- Phone par chart bhi swipe hoga, taaki saal ke labels ek doosre par na chadhein.
- "9.1% margin" badge ab do line mein nahi tootega.
- User ko dikhne wala "Layer 1" jaisa developer word hata diya.

**Kaise lagayein:** zip ko `filesure-project` folder ke andar extract karo, files replace karo, aur `npm run dev` dobara chalao.

Maine updated page ko browser mein khol kar ya tests chala kar check **nahi** kiya hai. `npm test` chalao, phir laptop par 100% zoom aur phone view (DevTools mein `Ctrl + Shift + M`) dono dekho. Kuch toota dikhe to screenshot bhej do.

Ek chhoti cheez baaki hai: chart mein neeche -400L tak khaali jagah waise hi hai. Aur tumhare requirement screenshot ke hisaab se deadline **31 December, 11:59 pm IST** hai.


---

*Exported by [AI Chat Exporter for Claude](https://github.com/TheRajatJain/ai-chat-exporter) · December 30, 2026 at 5:34 PM*
