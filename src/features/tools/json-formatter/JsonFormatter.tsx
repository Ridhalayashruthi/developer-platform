'use client';

import { useState } from 'react';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from '../data-conversion/ToolActions';
import { beautifyJSON, downloadJSON, minifyJSON, validateJSON } from './json.utils';

const EXAMPLE = '{"orderId":9007199254740993,"items":[{"sku":"A1","quantity":2}],"status":"ready"}';
const LIMIT = 500_000;

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<2 | 4>(2);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  function update(value: string) {
    setInput(value);
    setOutput('');
    setError('');
    setStatus('');
  }

  function run(action: 'format' | 'minify' | 'validate') {
    setOutput('');
    setError('');
    setStatus('');
    try {
      if (input.length > LIMIT) throw new Error('Use up to 500,000 characters per operation.');
      if (action === 'validate') {
        const validation = validateJSON(input);
        if (!validation.valid) throw new Error(validation.error);
        setStatus('Valid JSON.');
        return;
      }
      const next = action === 'format' ? beautifyJSON(input, indent) : minifyJSON(input);
      setOutput(next);
      setStatus(action === 'format' ? 'Formatted JSON.' : 'Minified JSON.');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Invalid JSON.');
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <form className={panel} onSubmit={(event) => { event.preventDefault(); run('format'); }}>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <label htmlFor="formatter-input" className="font-semibold">JSON input</label>
          <div className="flex items-center gap-2">
            <label htmlFor="formatter-indent" className="text-sm text-subtle">Indentation</label>
            <select id="formatter-indent" className="min-h-11 rounded-lg border border-control-border bg-card px-2.5 text-sm text-foreground"
              value={indent} onChange={(event) => { setIndent(event.target.value === '4' ? 4 : 2); setOutput(''); setStatus(''); setError(''); }}>
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
            </select>
          </div>
        </div>
        <textarea id="formatter-input" rows={12} value={input} onChange={(event) => update(event.target.value)}
          spellCheck={false} className={editor} placeholder='{"status":"ready"}' aria-invalid={Boolean(error) || undefined} aria-describedby="formatter-error" />
        <p id="formatter-error" className="mt-2 wrap-break-word text-sm text-danger" role="status">{error}</p>
        <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="JSON actions">
          <button type="submit" disabled={!input.trim()} className={primaryAction + ' min-w-0 px-2 text-xs sm:text-sm'}>Format JSON</button>
          <button type="button" disabled={!input.trim()} onClick={() => run('minify')} className={secondaryAction + ' min-w-0 px-2 text-xs sm:text-sm'}>Minify</button>
          <button type="button" disabled={!input.trim()} onClick={() => run('validate')} className={secondaryAction + ' min-w-0 px-2 text-xs sm:text-sm'}>Validate</button>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-2" role="group" aria-label="JSON input options">
          <button type="button" onClick={() => update(EXAMPLE)} className={secondaryAction}>Try example</button>
          <button type="button" disabled={!input} onClick={() => update('')} className={secondaryAction}>Clear</button>
        </div>
      </form>
      <div className={panel}>
        <div className="flex min-h-11 items-center"><label htmlFor="formatter-output" className="font-semibold">JSON output</label></div>
        <textarea id="formatter-output" rows={12} value={output} readOnly spellCheck={false} className={editor} placeholder="Your result will appear here." />
        <p role="status" className="mt-2 text-sm text-subtle">{status || 'Formatting preserves number spelling and field names.'}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CopyOutput key={output} value={output} compactFeedback />
          <button type="button" disabled={!output} className={secondaryAction} onClick={() => downloadJSON(output)}>Download JSON</button>
        </div>
      </div>
    </div>
  );
}
