'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { jsonToCsv } from './conversions';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from './ToolActions';

const sample = '[\n  { "name": "Asha", "city": "Chennai", "orders": 3 },\n  { "name": "Leo", "city": "Berlin", "orders": 5 }\n]';

export default function JsonCsvConverter() {
  const [input, setInput] = useState(sample);
  const [result, setResult] = useState<ReturnType<typeof jsonToCsv> | null>(() => jsonToCsv(sample));
  const [error, setError] = useState('');

  function convert() {
    try { setResult(jsonToCsv(input)); setError(''); }
    catch (problem) { setResult(null); setError(problem instanceof Error ? problem.message : 'Unable to convert this JSON.'); }
  }

  function download() {
    if (!result) return;
    const url = URL.createObjectURL(new Blob(['\uFEFF', result.csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'converted.csv';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <form className={panel} onSubmit={(event) => { event.preventDefault(); convert(); }}>
        <label htmlFor="json-csv-input" className="font-semibold">JSON input</label>
        <textarea id="json-csv-input" rows={10} spellCheck={false} aria-invalid={!!error || undefined} aria-describedby="json-csv-error"
          value={input} onChange={(event) => { setInput(event.target.value); setResult(null); setError(''); }} className={editor} />
        <p id="json-csv-error" role="status" className="mt-2 text-sm text-danger">{error}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="submit" disabled={!input.trim()} className={primaryAction}>Convert to CSV</button>
          <button type="button" className={secondaryAction} onClick={() => { setInput(sample); setResult(jsonToCsv(sample)); setError(''); }}>Try example</button>
          <button type="button" disabled={!input} className={secondaryAction} onClick={() => { setInput(''); setResult(null); setError(''); }}>Clear</button>
        </div>
      </form>
      <div className={panel}>
        <label htmlFor="json-csv-output" className="font-semibold">CSV output</label>
        <textarea id="json-csv-output" rows={10} readOnly value={result?.csv ?? ''} className={editor} />
        <p className="mt-2 text-sm text-subtle" role="status">{result ? `${result.rows} rows · ${result.columns} columns` : 'Convert your JSON to see the result.'}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CopyOutput key={result?.csv ?? ''} value={result?.csv ?? ''} label="Copy CSV" />
          <button type="button" disabled={!result} className={secondaryAction} onClick={download}>
            <Download aria-hidden="true" className="size-4" /> Download CSV
          </button>
        </div>
      </div>
    </div>
  );
}
