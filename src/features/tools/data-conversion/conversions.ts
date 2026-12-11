export const URL_INPUT_LIMIT = 24_000;
export const JSON_INPUT_LIMIT = 750_000;
const MAX_ROWS = 5_000;
const MAX_COLUMNS = 250;
const MAX_CELLS = 250_000;
const MAX_CSV_LENGTH = 4_000_000;

export function convertUrlComponent(input: string, mode: 'encode' | 'decode', formStyle = false): string {
  if (input.length > URL_INPUT_LIMIT) throw new Error('Enter at most 24,000 characters.');
  try {
    if (mode === 'decode') return decodeURIComponent(formStyle ? input.replace(/\+/g, ' ') : input);
    const encoded = encodeURIComponent(input);
    return formStyle ? encoded.replace(/%20/g, '+') : encoded;
  } catch {
    throw new Error(mode === 'decode'
      ? 'This text contains an incomplete or invalid percent escape.'
      : 'This text contains an incomplete Unicode character.');
  }
}

type JsonRow = Record<string, unknown>;
function isRow(value: unknown): value is JsonRow {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function csvCell(value: unknown) {
  let text = value === null || value === undefined ? '' :
    typeof value === 'object' ? JSON.stringify(value) : String(value);
  // Prefix formula-like untrusted text, not actual JSON numbers.
  if (typeof value === 'string' && (/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(text) || /^[\t\r\n]/.test(text))) text = "'" + text;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function jsonToCsv(input: string): { csv: string; rows: number; columns: number } {
  if (input.length > JSON_INPUT_LIMIT) throw new Error('Use JSON under 750,000 characters.');
  let value: unknown;
  try { value = JSON.parse(input); } catch { throw new Error('Enter valid JSON. Check for trailing commas or missing quotes.'); }
  const rows = Array.isArray(value) ? value : [value];
  if (!rows.length || !rows.every(isRow)) throw new Error('Enter a JSON object or a nonempty array of JSON objects.');
  if (rows.length > MAX_ROWS) throw new Error('Use up to 5,000 rows per conversion.');
  const fields = new Set<string>();
  for (const row of rows) {
    for (const key of Object.keys(row)) fields.add(key);
    if (fields.size > MAX_COLUMNS || fields.size * rows.length > MAX_CELLS) {
      throw new Error('This table is too large. Split it into smaller batches (up to 250 columns and 250,000 cells).');
    }
  }
  const columns = [...fields];
  if (!columns.length) throw new Error('Add at least one field to your JSON objects.');
  const lines = [columns.map(csvCell).join(',')];
  let length = lines[0].length;
  for (const row of rows) {
    const line = columns.map((key) => csvCell(Object.hasOwn(row, key) ? row[key] : undefined)).join(',');
    length += line.length + 2;
    if (length > MAX_CSV_LENGTH) throw new Error('The CSV is too large. Convert a smaller batch.');
    lines.push(line);
  }
  return { csv: lines.join('\r\n'), rows: rows.length, columns: columns.length };
}
