/**
 * Layer 3 (Display Helpers): Indian Financial Formatting
 *
 * Pure formatting utilities for currency (₹ Lakhs / ₹ Crores / exact INR),
 * percentages, dates, and raw filing summaries.
 * Zero React dependency; safe on null, undefined, NaN, invalid decimals,
 * impossible calendar dates, and unexpected input types.
 */

const UNIT_DIVISORS = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

const UNIT_SUFFIXES = {
  rupees: '',
  lakhs: ' L',
  crores: ' Cr',
};

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MAX_FRACTION_DIGITS = 20;

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function normalizeZero(num) {
  return Object.is(num, -0) ? 0 : num;
}

function normalizeUnit(unit) {
  if (typeof unit !== 'string') return 'lakhs';
  const cleaned = unit.trim().toLowerCase();
  return Object.hasOwn(UNIT_DIVISORS, cleaned) ? cleaned : 'lakhs';
}

function sanitizeDecimals(value, fallback) {
  if (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= MAX_FRACTION_DIGITS
  ) {
    return value;
  }
  return fallback;
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonEmptyStringOrNull(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRealCalendarDate(year, month, day) {
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function hasNonZeroDigit(formattedText) {
  return /[1-9]/.test(formattedText);
}

/**
 * Converts integer INR into a numeric value in the selected display unit
 * ("lakhs", "crores", or "rupees") for charts. Preserves null for missing gaps.
 */
export function toDisplayUnitValue(amountInr, unit = 'lakhs') {
  if (!isFiniteNumber(amountInr)) return null;
  const normalizedUnit = normalizeUnit(unit);
  return normalizeZero(amountInr / UNIT_DIVISORS[normalizedUnit]);
}

/**
 * Formats an INR integer into Indian shorthand (e.g., "₹18.40 L", "₹11.25 Cr", "-₹3.10 L").
 */
export function formatInr(amountInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(amountInr)) return '—';

  const normalizedUnit = normalizeUnit(unit);
  const defaultDecimals = normalizedUnit === 'rupees' ? 0 : 2;
  const rawDecimals = isPlainObject(options) ? options.decimals : undefined;
  const decimals = sanitizeDecimals(rawDecimals, defaultDecimals);

  const scaled = normalizeZero(amountInr / UNIT_DIVISORS[normalizedUnit]);
  const absVal = Math.abs(scaled);

  const formattedNum = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(absVal);

  const sign = scaled < 0 && hasNonZeroDigit(formattedNum) ? '-' : '';
  return `${sign}₹${formattedNum}${UNIT_SUFFIXES[normalizedUnit]}`;
}

/**
 * Formats an INR delta with explicit + or - sign (e.g., "+₹10.00 L", "-₹1.70 L").
 */
export function formatSignedInr(deltaInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(deltaInr)) return '—';
  const normalized = normalizeZero(deltaInr);
  const formatted = formatInr(normalized, unit, options);
  if (normalized > 0 && hasNonZeroDigit(formatted)) return `+${formatted}`;
  return formatted;
}

/**
 * Formats exact whole rupees with Indian comma grouping (e.g., "₹1,20,00,000", "-₹3,10,000").
 */
export function formatInrExact(amountInr) {
  return formatInr(amountInr, 'rupees', { decimals: 0 });
}

/**
 * Formats a plain count using Indian comma grouping (e.g., "15,000").
 */
export function formatIndianNumber(value) {
  if (!isFiniteNumber(value)) return '—';
  return new Intl.NumberFormat('en-IN').format(normalizeZero(value));
}

/**
 * Formats a percentage value (e.g., "9.1%", "-16.8%").
 */
export function formatPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const safeDecimals = sanitizeDecimals(decimals, 1);
  const normalized = normalizeZero(pct);
  const formattedNum = Math.abs(normalized).toFixed(safeDecimals);
  const sign = normalized < 0 && hasNonZeroDigit(formattedNum) ? '-' : '';
  return `${sign}${formattedNum}%`;
}

/**
 * Formats a percentage change with explicit + or - sign (e.g., "+54.5%", "-7.6%").
 */
export function formatSignedPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const normalized = normalizeZero(pct);
  const formatted = formatPercent(normalized, decimals);
  if (normalized > 0 && hasNonZeroDigit(formatted)) return `+${formatted}`;
  return formatted;
}

/**
 * Formats an ISO date string ("YYYY-MM-DD") into "11 Jul 2016" after validating
 * that it is a real calendar date. Falls back cleanly to fallbackRaw or "—".
 */
export function formatDate(isoDate, fallbackRaw = null) {
  if (typeof isoDate === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (isRealCalendarDate(year, month, day)) {
        return `${day} ${MONTHS_SHORT[month - 1]} ${match[1]}`;
      }
    }
  }

  const fallback = nonEmptyStringOrNull(fallbackRaw);
  return fallback ?? '—';
}

/**
 * Builds a concise summary of the original un-normalized filing values for the audit table.
 */
export function formatRawFilingValue(record) {
  if (!isPlainObject(record)) return '—';
  const form = nonEmptyStringOrNull(record.form)?.toLowerCase() ?? '';

  if (form === 'accounts') {
    const unitText = nonEmptyStringOrNull(record.rawUnit);
    const unitLabel = unitText ? ` ${unitText}` : '';
    const rev = isFiniteNumber(record.rawRevenue)
      ? `Rev: ${formatIndianNumber(record.rawRevenue)}${unitLabel}`
      : 'Rev: —';
    const prof = isFiniteNumber(record.rawProfit)
      ? `Profit: ${formatIndianNumber(record.rawProfit)}${unitLabel}`
      : 'Profit: —';
    return `${rev} · ${prof}`;
  }

  if (form === 'incorporation') {
    const parts = [];
    if (isFiniteNumber(record.capitalInr)) {
      parts.push(`Capital: ${formatInrExact(record.capitalInr)}`);
    }
    if (Array.isArray(record.directors)) {
      const validDirectors = record.directors
        .map(nonEmptyStringOrNull)
        .filter(Boolean);
      if (validDirectors.length > 0) {
        parts.push(`Directors: ${validDirectors.join(', ')}`);
      }
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'share allotment') {
    const parts = [];
    if (isFiniteNumber(record.shares)) {
      parts.push(`${formatIndianNumber(record.shares)} shares`);
    }
    if (isFiniteNumber(record.raisedInr)) {
      parts.push(`Raised: ${formatInrExact(record.raisedInr)}`);
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'loan registered' || form === 'loan repaid') {
    const parts = [];
    const lender = nonEmptyStringOrNull(record.lender);
    if (lender) parts.push(lender);
    if (isFiniteNumber(record.amountInr)) {
      parts.push(formatInrExact(record.amountInr));
    }
    return parts.join(' · ') || '—';
  }

  if (form === 'annual return') {
    if (isFiniteNumber(record.shareholders)) {
      const label = record.shareholders === 1 ? 'shareholder' : 'shareholders';
      return `${formatIndianNumber(record.shareholders)} ${label}`;
    }
    return '—';
  }

  if (form === 'director joined' || form === 'director left') {
    return nonEmptyStringOrNull(record.name) ?? '—';
  }

  return '—';
}
