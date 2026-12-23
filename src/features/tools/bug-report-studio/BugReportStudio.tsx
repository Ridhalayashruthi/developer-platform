'use client';
import { useState } from 'react';
import { DEFAULT_FIELDS } from '../payload-redactor/redact';
import { buildReport, type ReportInput } from './report';
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from '../data-conversion/ToolActions';

const EMPTY: ReportInput = { title: '', environment: '', steps: '', expected: '', actual: '', payload: '', fields: DEFAULT_FIELDS };
const SAMPLE: ReportInput = {
  title: 'Order page shows a blank status badge',
  environment: 'Chrome on desktop; staging; order details page',
  steps: 'Open an existing order\nRefresh the details page\nLook at the status badge',
  expected: 'The status badge shows Ready.',
  actual: 'The badge is blank even though the response contains a status.',
  payload: '{"status":"ready","orderId":9007199254740993,"email":"alex@example.test","accessToken":"DEMO_TOKEN"}',
  fields: DEFAULT_FIELDS,
};
type Result = ReturnType<typeof buildReport>;

export default function BugReportStudio() {
  const [form, setForm] = useState<ReportInput>(EMPTY);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const change = (field: keyof ReportInput, value: string) => {
    setForm(previous => ({ ...previous, [field]: value }));
    setResult(null); setError('');
  };
  function load(next: ReportInput) { setForm(next); setResult(null); setError(''); }
  function run() {
    setResult(null); setError('');
    try { setResult(buildReport(form)); }
    catch (err) { setError(err instanceof Error ? err.message : 'Could not generate report.'); }
  }
  function download() {
    if (!result) return;
    const url = URL.createObjectURL(new Blob([result.markdown], {type:'text/markdown'}));
    const a = document.createElement('a'); a.href = url; a.download = 'bug-report.md'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const fields = [
    { key:'title', text:'Issue title', rows:1, placeholder:'What went wrong?', required:true },
    { key:'environment', text:'Environment (optional)', rows:2, placeholder:'Browser, OS, build or environment', required:false },
    { key:'steps', text:'Reproduction steps (one per line)', rows:4, placeholder:'Open the page…', required:true },
    { key:'expected', text:'Expected result', rows:2, placeholder:'What should happen?', required:true },
    { key:'actual', text:'Actual result', rows:2, placeholder:'What actually happened?', required:true },
  ] as const;
  return (
    <>
      <div className="rounded-xl border border-border bg-brand-soft/50 p-4 text-sm leading-6 text-subtle"><strong className="text-foreground">Your draft stays on your device.</strong> The optional payload masks selected fields. Other JSON fields, keys, and your written notes may still contain private information. Review everything before copying or downloading. Nothing is automatically posted to an issue tracker.</div>
      <div className="grid gap-4 lg:grid-cols-2">
        <form className={panel + ' space-y-4'} onSubmit={e=>{e.preventDefault();run();}}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Describe the issue</h2>
            <button type="button" className={secondaryAction} onClick={()=>load(SAMPLE)}>Try sample issue</button>
          </div>
          {fields.map(({key,text,rows,placeholder,required})=><div key={key}>
            <label htmlFor={'report-'+key} className="text-sm font-semibold">{text}{required?' *':''}</label>
            <textarea id={'report-'+key} rows={rows} className={editor} value={form[key]} onChange={e=>change(key,e.target.value)} placeholder={placeholder} maxLength={key==='title'?180:20000} required={required}/>
          </div>)}
          <details className="rounded-xl border border-border p-3" open={Boolean(form.payload) || undefined}>
            <summary className="cursor-pointer font-medium text-brand">Attach a redacted JSON example (optional)</summary>
            <label htmlFor="report-payload" className="mt-3 block text-sm font-semibold">JSON payload</label>
            <textarea id="report-payload" rows={6} className={editor} value={form.payload} onChange={e=>change('payload',e.target.value)} spellCheck={false} placeholder='{"status":"ready","token":"DEMO_TOKEN"}'/>
            <label htmlFor="report-fields" className="mt-3 block text-sm font-semibold">Fields to mask (comma-separated)</label>
            <textarea id="report-fields" rows={3} className={editor} value={form.fields} onChange={e=>change('fields',e.target.value)} spellCheck={false}/>
          </details>
          <p role="alert" className="text-sm text-danger">{error}</p>
          <div className="flex flex-wrap gap-2"><button type="submit" className={primaryAction}>Generate reviewable report</button><button type="button" className={secondaryAction} onClick={()=>load(EMPTY)}>Clear draft</button></div>
        </form>
        <div className={panel + ' lg:sticky lg:top-24 lg:self-start'}>
          <label htmlFor="report-output" className="text-lg font-semibold">Markdown report</label>
          <p className="mt-1 text-sm text-subtle">Copy into GitHub, Jira text fields, or a team chat after reviewing the content.</p>
          <textarea id="report-output" rows={23} readOnly className={editor} placeholder="Your structured report will appear here." value={result?.markdown??''}/>
          <p role="status" className="mt-3 text-sm text-subtle">{result ? result.masked===null?'Report generated without a JSON attachment.':`Report generated; ${result.masked} JSON value(s) masked. Review the report before sharing.`:'Fill in the issue details to generate a report.'}</p>
          <div className="mt-4 flex flex-wrap gap-2"><CopyOutput key={result?.markdown??''} value={result?.markdown??''} label="Copy Markdown"/><button type="button" className={secondaryAction} disabled={!result} onClick={download}>Download .md</button></div>
        </div>
      </div>
    </>
  );
}
