import { beautifyJSON } from '../json-formatter/json.utils';
import type { DecodedJwt } from './types';

function decodeObject(value: string, label: string) {
  try {
    const binary = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
    const text = new TextDecoder('utf-8', { fatal: true }).decode(
      Uint8Array.from(binary, (byte) => byte.charCodeAt(0))
    );
    const json: unknown = JSON.parse(text);
    if (json === null || typeof json !== 'object' || Array.isArray(json)) throw new Error();
    return { claims: json as Record<string, unknown>, formatted: beautifyJSON(text) };
  } catch {
    throw new Error(label + ' must be a Base64URL-encoded UTF-8 JSON object.');
  }
}

function numericDate(value: unknown) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  const date = new Date(value * 1000);
  return Number.isFinite(date.valueOf()) ? date : undefined;
}

export function decodeJwt(token: string): DecodedJwt {
  const parts = token.trim().replace(/^Bearer\s+/i, '').split('.');
  if (parts.length === 5) throw new Error('This looks like an encrypted JWT (JWE). This tool only reads unencrypted three-part JWTs.');
  if (parts.length !== 3 || !parts[0] || !parts[1] || parts.some((part) => !/^[A-Za-z0-9_-]*$/.test(part))) {
    throw new Error('Enter an unencrypted JWT with three Base64URL parts separated by periods.');
  }
  const header = decodeObject(parts[0], 'Header');
  const payload = decodeObject(parts[1], 'Payload');
  const issuedAt = numericDate(payload.claims.iat);
  const expiresAt = numericDate(payload.claims.exp);

  return {
    header: header.formatted,
    payload: payload.formatted,
    signature: parts[2],
    info: {
      algorithm: typeof header.claims.alg === 'string' ? header.claims.alg : 'Not set',
      type: typeof header.claims.typ === 'string' ? header.claims.typ : 'Not set',
      issuedAt: issuedAt?.toISOString(),
      expiresAt: expiresAt?.toISOString(),
      status: expiresAt ? (expiresAt.valueOf() > Date.now() ? 'Not expired' : 'Expired') : 'Unknown',
    },
  };
}
