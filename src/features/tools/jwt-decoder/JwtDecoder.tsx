'use client';

import { useState } from 'react';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from '../data-conversion/ToolActions';
import { decodeJwt } from './jwt.utils';
import type { DecodedJwt } from './types';

export default function JwtDecoder() {
  const [token, setToken] = useState('');
  const [decoded, setDecoded] = useState<DecodedJwt | null>(null);
  const [error, setError] = useState('');

  function update(value: string) {
    setToken(value);
    setDecoded(null);
    setError('');
  }

  function decode() {
    try {
      if (token.length > 150_000) throw new Error('Use a token under 150,000 characters.');
      setDecoded(decodeJwt(token));
      setError('');
    } catch (problem) {
      setDecoded(null);
      setError(problem instanceof Error ? problem.message : 'Unable to decode this JWT.');
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-4 text-sm text-subtle">
        <strong className="text-foreground">Decode only.</strong> Decoded claims are untrusted. This tool does not verify the signature, issuer, audience, or access rights.
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <form className={panel} onSubmit={(event) => { event.preventDefault(); decode(); }}>
          <label htmlFor="jwt-token-input" className="font-semibold">JWT or Bearer header value</label>
          <textarea id="jwt-token-input" rows={10} value={token} onChange={(event) => update(event.target.value)} className={editor}
            placeholder="Paste an unencrypted three-part JWT" spellCheck={false} autoComplete="off" aria-invalid={Boolean(error) || undefined} aria-describedby="jwt-decode-error" />
          <p id="jwt-decode-error" className="mt-2 text-sm text-danger" role="status">{error}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" className={primaryAction} disabled={!token.trim()}>Decode JWT</button>
            <button type="button" className={secondaryAction} disabled={!token} onClick={() => update('')}>Clear</button>
          </div>
        </form>
        <section className={panel} aria-labelledby="jwt-decoded-title">
          <h2 id="jwt-decoded-title" className="font-semibold">Decoded token</h2>
          {decoded ? <>
            <div className="mt-3"><CopyOutput key={token} value={'Header\n' + decoded.header + '\n\nPayload\n' + decoded.payload + '\n\nSignature (encoded)\n' + decoded.signature} label="Copy all decoded fields" /></div>
            <dl className="mt-3 grid gap-2 rounded-lg bg-inset p-3 text-sm sm:grid-cols-2">
              <div><dt className="text-subtle">Algorithm claim</dt><dd className="wrap-break-word font-mono">{decoded.info.algorithm}</dd></div>
              <div><dt className="text-subtle">Type claim</dt><dd className="wrap-break-word font-mono">{decoded.info.type}</dd></div>
              <div><dt className="text-subtle">Issued (UTC)</dt><dd className="wrap-break-word font-mono">{decoded.info.issuedAt ?? 'Not set or invalid'}</dd></div>
              <div><dt className="text-subtle">Expires (UTC)</dt><dd className="wrap-break-word font-mono">{decoded.info.expiresAt ?? 'Not set or invalid'}</dd></div>
            </dl>
            <p role="status" className="mt-3 text-sm text-subtle">Expiration claim: <strong className={decoded.info.status === 'Expired' ? 'text-danger' : 'text-foreground'}>{decoded.info.status}</strong> · Signature not verified.</p>
            {([
              ['Header JSON', decoded.header],
              ['Payload JSON', decoded.payload],
              ['Signature (encoded)', decoded.signature],
            ] as const).map(([label, value]) => (
              <div key={label} className="mt-4 space-y-2">
                <h3 className="text-sm font-semibold">{label}</h3>
                <pre className="max-h-60 overflow-auto rounded-lg border border-border bg-inset p-3 font-mono text-sm whitespace-pre-wrap break-all">{value || 'No signature bytes present.'}</pre>
                {value && <CopyOutput key={value} value={value} label={'Copy ' + label.toLowerCase()} />}
              </div>
            ))}
          </> : <p className="mt-2 text-sm text-subtle">Decode a token to see its header, claims, and encoded signature.</p>}
        </section>
      </div>
    </div>
  );
}
