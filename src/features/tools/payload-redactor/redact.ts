// Validate with JSON.parse, but edit raw tokens so duplicate keys and number
// spelling (including integers beyond MAX_SAFE_INTEGER) survive unchanged.
export const DEFAULT_FIELDS = 'password, passphrase, token, accessToken, refreshToken, idToken, apiKey, x-api-key, secret, clientSecret, authorization, cookie, setCookie, privateKey, email, phone, phoneNumber, creditCard, cardNumber, cvv';
const REDACTED = '"[REDACTED]"';
const INPUT_LIMIT = 250_000;
const MAX_DEPTH = 200;

function normalizeField(field: string) {
  return field.trim().toLowerCase().replace(/[-_\s]/g, '');
}

export function redactPayload(input: string, fields: string) {
  if (!input.trim()) throw new Error('Paste a JSON payload first.');
  if (input.length > INPUT_LIMIT) throw new Error('Use up to 250,000 characters at a time.');
  const keys = new Set(fields.split(',').map(normalizeField).filter(Boolean));
  if (!keys.size) throw new Error('Enter at least one field name to mask.');
  try { JSON.parse(input); } catch { throw new Error('Invalid JSON. Check quotes, commas and brackets.'); }
  const tokens = input.match(/"(?:\\[\s\S]|[^"\\])*"|[{}\[\],:]|[^{}\[\],:\s"]+/g) ?? [];
  let position = 0;
  let outputLength = 0;
  let count = 0;
  const output: string[] = [];
  const matches = new Map<string, number>();
  const emit = (piece: string) => {
    outputLength += piece.length;
    if (outputLength > 4_000_000) throw new Error('Result is too large. Use a smaller JSON payload.');
    output.push(piece);
  };
  function value(depth: number, visible: boolean) {
    if (depth > MAX_DEPTH) throw new Error('JSON is nested too deeply.');
    const first = tokens[position++];
    if (first === undefined) throw new Error("Unable to read this JSON payload.");
    if (first === '{' || first === '[') {
      const close = first === '{' ? '}' : ']';
      if (visible) emit(first);
      let initial = true;
      while (tokens[position] !== close) {
        if (!initial) {
          position++; // validated separator
          if (visible) emit(',');
        }
        if (visible) emit('\n' + '  '.repeat(depth + 1));
        initial = false;
        if (first === '{') {
          const key = tokens[position++];
          position++; // colon
          const field = JSON.parse(key) as string;
          if (visible) emit(key + ': ');
          const match = visible && keys.has(normalizeField(field));
          if (match) {
            count++;
            matches.set(field, (matches.get(field) ?? 0) + 1);
            emit(REDACTED);
          }
          value(depth + 1, visible && !match);
        } else {
          value(depth + 1, visible);
        }
      }
      position++;
      if (visible) {
        if (!initial) emit('\n' + '  '.repeat(depth));
        emit(close);
      }
    } else if (visible) {
      emit(first);
    }
  }
  value(0, true);
  return { output: output.join(''), count, matches: Array.from(matches, ([field, count]) => ({ field, count })) };
}
