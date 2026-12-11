'use client';

import { useState } from 'react';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from '../data-conversion/ToolActions';
import { decodeBase64, downloadText, encodeBase64 } from './base64.utils';

const EXAMPLE = 'Hello • வணக்கம் 🌍';
const LIMIT = 250_000;

export default function Base64Encoder() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [urlSafe, setUrlSafe] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  function update(value: string) {
    setInput(value);
    setResult(null);
    setError('');
  }

  function convert() {
    try {
      if (input.length > LIMIT) throw new Error('Use up to 250,000 characters per conversion.');
      setResult(mode === 'encode' ? encodeBase64(input, urlSafe) : decodeBase64(input));
      setError('');
    } catch (problem) {
      setResult(null);
      setError(problem instanceof Error ? problem.message : 'Unable to convert this text.');
    }
  }

  return (
    <div className="space-y-3">
      <div role="group" aria-label="Base64 operation" className="flex flex-wrap gap-2">
        {(['encode', 'decode'] as const).map((item) => (
          <button key={item} type="button" aria-pressed={mode === item} onClick={() => { setMode(item); update(input); }}
            className={item === mode ? 'inline-flex min-h-11 items-center rounded-lg border border-ring bg-brand-soft/70 px-3 py-2 text-sm font-semibold text-brand' : secondaryAction}>
            {item === 'encode' ? 'Encode' : 'Decode'}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <form className={`${panel} flex flex-col`} onSubmit={(event) => { event.preventDefault(); convert(); }}>
          <label htmlFor="base64-input" className="font-semibold">{mode === 'encode' ? 'Text to encode' : 'Base64 to decode'}</label>
          <textarea id="base64-input" rows={9} className={`${editor} lg:resize-none`} spellCheck={false} value={input}
            onChange={(event) => update(event.target.value)} aria-invalid={Boolean(error) || undefined} aria-describedby="base64-feedback" />
          {mode === 'encode' ? (
            <label className="mt-2 flex min-h-11 items-center gap-2 text-sm text-subtle">
              <input type="checkbox" checked={urlSafe} onChange={(event) => { setUrlSafe(event.target.checked); update(input); }} className="size-4 accent-brand" />
              Use URL-safe Base64 (no padding)
            </label>
          ) : <p className="mt-2 text-sm text-subtle">Accepts standard Base64 and Base64URL. For UTF-8 text, not binary files.</p>}
          <p id="base64-feedback" role="status" className="mt-2 text-sm text-danger">{error}</p>
          <div className="mt-auto flex flex-wrap items-start gap-2 pt-3">
            <button type="submit" disabled={mode === 'encode' ? !input : !input.trim()} className={primaryAction}>{mode === 'encode' ? 'Encode text' : 'Decode text'}</button>
            <button type="button" className={secondaryAction} onClick={() => update(mode === 'encode' ? EXAMPLE : encodeBase64(EXAMPLE, urlSafe))}>Try example</button>
            <button type="button" className={secondaryAction} disabled={!input} onClick={() => update('')}>Clear</button>
          </div>
        </form>
        <div className={`${panel} flex flex-col`}>
          <label htmlFor="base64-output" className="font-semibold">{mode === 'encode' ? 'Base64 result' : 'Decoded text'}</label>
          <textarea id="base64-output" rows={9} className={`${editor} lg:resize-none`} value={result ?? ''} placeholder="Your result will appear here." readOnly spellCheck={false} />
          <p className="mt-2 text-sm text-subtle" role="status">{result !== null && result.length + ' characters'}</p>
          <div className="mt-auto flex flex-wrap items-start gap-2 pt-3">
            <CopyOutput key={result ?? ''} value={result ?? ''} />
            <button type="button" className={secondaryAction} disabled={!result} onClick={() => { setMode(mode === 'encode' ? 'decode' : 'encode'); update(result ?? ''); }}>Use as input</button>
            <button type="button" className={secondaryAction} disabled={!result} onClick={() => result && downloadText(result)}>Download text</button>
          </div>
        </div>
      </div>
    </div>
  );
}
