import { redactPayload } from '../payload-redactor/redact';

export type ReportInput = { title: string; environment: string; steps: string; expected: string; actual: string; payload: string; fields: string };
const MAX_TEXT = 20_000;
export function buildReport(form: ReportInput) {
  const title = form.title.trim().replace(/\s+/g, ' ');
  const steps = form.steps.split(/\r?\n/).map(step => step.trim()).filter(Boolean);
  if (!title || !steps.length || !form.expected.trim() || !form.actual.trim()) throw new Error('Enter a title, reproduction steps, expected and actual results.');
  if ([form.title, form.environment, form.steps, form.expected, form.actual].some(value=>value.length > MAX_TEXT)) throw new Error('Keep each text section under 20,000 characters.');
  const redacted = form.payload.trim() ? redactPayload(form.payload, form.fields) : null;
  const lines = [
    '# ' + title, '', '## Environment', form.environment.trim() || 'Not specified', '',
    '## Steps to reproduce', ...steps.map((step, index) => `${index + 1}. ${step.replace(/^\d+[.)]\s+/, '')}`), '',
    '## Expected result', form.expected.trim(), '', '## Actual result', form.actual.trim(),
  ];
  if (redacted) {
    // Choose a fenced code delimiter that cannot be closed by user JSON.
    let longest = 2;
    for (const group of redacted.output.match(/`+/g) ?? []) longest = Math.max(longest, group.length);
    const fence = '`'.repeat(longest + 1);
    lines.push('', '## Redacted JSON example', fence + 'json', redacted.output, fence);
  }
  return { markdown: lines.join('\n') + '\n', masked: redacted?.count ?? null };
}
