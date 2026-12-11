'use client';

import { useState } from 'react';
import { convertUrlComponent } from './conversions';
import { CopyOutput, editor, panel, secondaryAction } from './ToolActions';

const sample = 'coffee & tea + snacks';

export default function UrlConverter() {
  const [input, setInput] = useState(sample);
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [form, setForm] = useState(false);
  let result = '';
  let error = '';
  try { result = convertUrlComponent(input, mode, form); }
  catch (problem) { error = problem instanceof Error ? problem.message : 'Unable to convert this text.'; }

  function loadExample() {
    setInput(mode === 'decode' ? convertUrlComponent(sample, 'encode', form) : sample);
  }

  return (
    <div className="space-y-4">
      <div className={panel}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="URL conversion mode">
          {(['encode', 'decode'] as const).map((item) => (
            <button type="button" key={item} aria-pressed={item === mode} onClick={() => setMode(item)} className={item === mode ? 'inline-flex min-h-11 items-center rounded-lg border border-ring bg-brand-soft/70 px-3 py-2 text-sm font-semibold text-brand' : secondaryAction}>
              {item === 'encode' ? 'Encode' : 'Decode'}
            </button>
          ))}
          <button type="button" onClick={loadExample} className={secondaryAction}>Try example</button>
          <button type="button" onClick={() => setInput('')} className={secondaryAction} disabled={!input}>Clear</button>
        </div>
        <label className="mt-3 flex min-h-11 items-center gap-2 text-sm text-subtle">
          <input type="checkbox" checked={form} onChange={(event) => setForm(event.target.checked)} className="size-4 accent-brand" />
          Form-style spaces (use + for spaces)
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className={panel}>
          <label htmlFor="url-input" className="font-semibold">Input text</label>
          <textarea id="url-input" rows={8} spellCheck={false} value={input} onChange={(event) => setInput(event.target.value)}
            aria-invalid={!!error || undefined} aria-describedby="url-input-error" className={editor} />
          <p id="url-input-error" role="status" className="mt-2 text-sm text-danger">{error}</p>
        </div>
        <div className={panel}>
          <label htmlFor="url-result" className="font-semibold">{mode === 'encode' ? 'Encoded result' : 'Decoded result'}</label>
          <textarea id="url-result" rows={8} readOnly value={result} spellCheck={false} className={editor} />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CopyOutput key={result} value={result} />
            <button type="button" disabled={!result || !!error} onClick={() => { setInput(result); setMode(mode === 'encode' ? 'decode' : 'encode'); }} className={secondaryAction}>Use result as input</button>
          </div>
        </div>
      </div>
    </div>
  );
}
