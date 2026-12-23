'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from '../data-conversion/ToolActions';
import { DEFAULT_FIELDS, redactPayload } from './redact';

const EXAMPLE = JSON.stringify({
  requestId: 'demo-28',
  customer: { email: 'alex@example.test', phone: '000-000-0000' },
  headers: { Authorization: 'Bearer DEMO_TOKEN', 'X-API-Key': 'DEMO_KEY' },
  items: [{ sku: 'A1', quantity: 2, accessToken: 'DEMO_TOKEN' }],
  status: 'ready',
}, null, 2);

type Result = ReturnType<typeof redactPayload>;
const DEFAULT_KEYS = DEFAULT_FIELDS;

export default function PayloadRedactor() {
  const [input, setInput] = useState('');
  const [fields, setFields] = useState(DEFAULT_KEYS);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  function invalidate() { setResult(null); setError(''); }
  function updateInput(value: string) { setInput(value); invalidate(); }
  function updateFields(value: string) { setFields(value); invalidate(); }
  function run() {
    invalidate();
    try { setResult(redactPayload(input, fields)); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Unable to process this JSON.'); }
  }
  function download() {
    if (!result) return;
    const url = URL.createObjectURL(new Blob([result.output], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'redacted-payload.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <div className="flex gap-3 rounded-xl border border-border bg-brand-soft/50 p-4 text-sm leading-6 text-subtle">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
        <p><strong className="text-foreground">Review before sharing.</strong> This tool masks values under the field names you specify. It does not detect every secret, personal detail or sensitive value. Nothing you enter is uploaded; site analytics may record your visit.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <form className={panel} onSubmit={(event) => { event.preventDefault(); run(); }}>
          <label htmlFor="redactor-input" className="flex min-h-11 items-center font-semibold">Original JSON</label>
          <textarea id="redactor-input" rows={12} className={editor} placeholder='{"email":"alex@example.test"}' value={input} onChange={(event) => updateInput(event.target.value)} spellCheck={false} autoComplete="off" />
          <label htmlFor="redactor-fields" className="mt-4 block text-sm font-semibold">Fields to mask</label>
          <p id="field-help" className="mt-1 text-xs leading-5 text-muted-foreground">Comma-separated names, matched case-insensitively anywhere in nested objects and arrays. Hyphens, underscores and spaces are ignored.</p>
          <textarea id="redactor-fields" aria-describedby="field-help" rows={4} className={editor} spellCheck={false} value={fields} onChange={(event) => updateFields(event.target.value)} />
          <p role="alert" className="mt-2 text-sm text-danger">{error}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" className={primaryAction} disabled={!input.trim()}>Mask selected fields</button>
            <button type="button" className={secondaryAction} onClick={() => updateInput(EXAMPLE)}>Try example</button>
            <button type="button" className={secondaryAction} onClick={() => updateFields(DEFAULT_KEYS)}>Reset fields</button>
            <button type="button" className={secondaryAction} disabled={!input} onClick={() => updateInput('')}>Clear</button>
          </div>
        </form>
        <div className={panel}>
          <label htmlFor="redactor-output" className="flex min-h-11 items-center font-semibold">Redacted JSON</label>
          <textarea id="redactor-output" rows={12} className={editor} readOnly value={result?.output ?? ''} placeholder="The redacted result will appear here." spellCheck={false} />
          <p role="status" className="mt-3 text-sm text-subtle">
            {result ? result.count ? `${result.count} ${result.count === 1 ? 'value' : 'values'} masked. Review the result before you share it.` : 'No matching fields found. Your result may still contain sensitive data.' : 'Non-matching values, including exact numbers, are preserved.'}
          </p>
          {!!result?.matches.length && <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Masked fields">
            {result.matches.slice(0, 40).map(({ field, count }) => <span key={field} className="max-w-full break-all rounded-md bg-secondary px-2 py-1 text-xs text-subtle">{field}: {count}</span>)}
            {result.matches.length > 40 && <span className="text-xs text-muted-foreground">+{result.matches.length - 40} more</span>}
          </div>}
          <div className="mt-4 flex flex-wrap gap-2">
            <CopyOutput key={result?.output ?? ''} value={result?.output ?? ''} label="Copy redacted JSON" />
            <button type="button" disabled={!result} className={secondaryAction} onClick={download}>Download JSON</button>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">Matched values become the string [REDACTED], including objects, arrays and numeric values. The output is intended for review and sharing, not production API requests.</p>
        </div>
      </div>
    </>
  );
}
