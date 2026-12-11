'use client';

import { useId, useRef, useState } from 'react';
import { Check, Clipboard, Plus } from 'lucide-react';
import { MAX_PROMPT, PROFILES, estimateContext, parseBudget, type Profile } from './budget';
import { PROMPTS } from './prompts';

const field = 'mt-2 block w-full min-w-0 rounded-lg border border-control-border bg-inset px-3 py-2.5 text-base text-foreground';
const button = 'inline-flex min-h-11 items-center gap-2 rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary';
const card = 'min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5';
const number = new Intl.NumberFormat('en-US');
const presets = [['8k', '8192'], ['32k', '32768'], ['128k', '131072']];
const categories = [...new Set(PROMPTS.map((item) => item.category))];
const example = 'Explain the difference between a Promise and an async function. Give a short example and one common mistake.';

function TokenField({ label, value, update, minimum }: { label: string; value: string; update: (value: string) => void; minimum: number }) {
  const id = useId();
  const valid = parseBudget(value, minimum) !== null;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <input id={id} className={field} type="text" inputMode="numeric" autoComplete="off" value={value} maxLength={8}
        aria-invalid={!valid} aria-describedby={valid ? undefined : id + '-error'} onChange={(event) => update(event.target.value)} />
      {!valid && <p id={id + '-error'} className="mt-1 text-xs text-danger">Enter a whole number from {minimum} to 10,000,000.</p>}
    </div>
  );
}

export default function AiWorkspace() {
  const [text, setText] = useState('');
  const [profile, setProfile] = useState<Profile>('prose');
  const [context, setContext] = useState('8192');
  const [output, setOutput] = useState('1024');
  const [extra, setExtra] = useState('0');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [copied, setCopied] = useState('');
  const [status, setStatus] = useState('');
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const limit = parseBudget(context, 1);
  const reserved = parseBudget(output, 0);
  const overhead = parseBudget(extra, 0);
  const estimate = limit === null || reserved === null || overhead === null ? null : estimateContext(text, profile, limit, reserved, overhead);
  const matched = PROMPTS.filter((item) => (!category || item.category === category) && [item.title, item.category, item.prompt].join(' ').toLowerCase().includes(search.trim().toLowerCase()));

  function addPrompt(prompt: string) {
    const next = text ? text + '\n\n' + prompt : prompt;
    if (next.length > MAX_PROMPT) {
      setStatus('The text is too long to add another prompt.');
      return;
    }
    setText(next);
    setStatus('Template added to the planner.');
    promptRef.current?.focus();
  }

  async function copyPrompt(title: string, prompt: string) {
    setCopied('');
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(title);
      setStatus(title + ' copied.');
    } catch {
      setStatus('Could not access the clipboard. Select the template text to copy it.');
    }
  }

  return (
    <>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1fr_0.85fr]">
        <section className={card} aria-labelledby="planner-input">
          <h2 id="planner-input" className="text-lg font-semibold">Prompt to estimate</h2>
          <label htmlFor="ai-text" className="mt-3 block text-sm font-medium">Prompt or code</label>
          <textarea ref={promptRef} id="ai-text" rows={8} maxLength={MAX_PROMPT} spellCheck={false} value={text}
            onChange={(event) => setText(event.target.value)} className={field + ' resize-y font-mono'}
            placeholder="Paste the text you want to estimate" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={button} onClick={() => addPrompt(example)}>Add example</button>
            <button type="button" className={button + ' disabled:opacity-50'} disabled={!text} onClick={() => { setText(''); promptRef.current?.focus(); }}>Clear text</button>
          </div>
          <label htmlFor="ai-profile" className="mt-4 block text-sm font-medium">Estimation profile</label>
          <select id="ai-profile" className={field} value={profile} onChange={(event) => setProfile(event.target.value as Profile)}>
            {Object.entries(PROFILES).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
          </select>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">Planning estimates only, not a tokenizer or an API call. Code, non-English text, and emoji can vary substantially.</p>
        </section>
        <section className={card} aria-labelledby="planner-budget">
          <h2 id="planner-budget" className="text-lg font-semibold">Context budget</h2>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Context size presets">
            {presets.map(([label, value]) => <button key={value} type="button" className={button} aria-pressed={context === value} onClick={() => setContext(value)}>{label}</button>)}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <TokenField label="Context limit" value={context} update={setContext} minimum={1} />
            <TokenField label="Reserved output tokens" value={output} update={setOutput} minimum={0} />
            <TokenField label="Extra context tokens" value={extra} update={setExtra} minimum={0} />
          </div>
          {estimate ? <div className="mt-4 rounded-lg border border-border bg-inset p-3">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-subtle">Estimated input</dt><dd className="font-mono font-semibold text-foreground">{number.format(estimate.input)}</dd></div>
              <div><dt className="text-subtle">Budget used</dt><dd className="font-mono font-semibold text-foreground">{number.format(estimate.committed)}</dd></div>
              <div><dt className="text-subtle">Characters</dt><dd className="font-mono text-foreground">{number.format(estimate.characters)}</dd></div>
              <div><dt className="text-subtle">Words</dt><dd className="font-mono text-foreground">{number.format(estimate.words)}</dd></div>
            </dl>
            <progress className="mt-3 h-2 w-full accent-brand" aria-label="Estimated context budget used" value={Math.min(estimate.ratio, 1)} max={1} />
            <p className={'mt-2 text-sm font-semibold ' + (estimate.remaining < 0 ? 'text-danger' : estimate.ratio >= 0.9 ? 'text-warning' : 'text-success')}>
              {estimate.remaining < 0 ? number.format(-estimate.remaining) + ' tokens over budget' : number.format(estimate.remaining) + ' tokens remaining'}
            </p>
            {estimate.ratio >= 0.9 && <p className="mt-1 text-xs text-subtle">Leave more headroom for tokenizer and request overhead differences.</p>}
          </div> : <p className="mt-4 text-sm text-subtle">Enter valid budget values to see the estimate.</p>}
        </section>
      </div>

      <section className={card} aria-labelledby="prompt-library">
        <h2 id="prompt-library" className="text-xl font-semibold">Developer prompt library</h2>
        <p className="mt-1 text-sm leading-6 text-subtle">Find a starting point, copy it, or add it to the planner to edit and estimate.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div><label htmlFor="prompt-search" className="text-sm font-medium">Search prompts</label><input type="search" id="prompt-search" autoComplete="off" className={field} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="e.g. testing or TypeScript" /></div>
          <div><label htmlFor="prompt-category" className="text-sm font-medium">Category</label><select id="prompt-category" className={field} value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
        </div>
        <p className="mt-3 text-xs text-subtle" role="status">{matched.length} {matched.length === 1 ? 'prompt' : 'prompts'} found.{status ? ' ' + status : ''}</p>
        {matched.length ? <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {matched.map((item) => <li key={item.title} className="grid min-w-0 content-start gap-3 rounded-xl border border-border bg-inset/60 p-3 sm:p-4">
            <div><p className="text-xs font-semibold text-brand">{item.category}</p><h3 className="mt-1 font-semibold text-foreground">{item.title}</h3></div>
            <p className="text-sm leading-6 text-subtle">{item.prompt}</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={button} aria-label={'Copy ' + item.title} onClick={() => void copyPrompt(item.title, item.prompt)}>{copied === item.title ? <Check aria-hidden="true" className="size-4" /> : <Clipboard aria-hidden="true" className="size-4" />}{copied === item.title ? 'Copied' : 'Copy'}</button>
              <button type="button" className={button} aria-label={'Add ' + item.title + ' to planner'} onClick={() => addPrompt(item.prompt)}><Plus aria-hidden="true" className="size-4" /> Add to planner</button>
            </div>
          </li>)}
        </ul> : <div className="mt-3"><p className="text-sm text-subtle">No matching prompts. Try a shorter search or clear the filters.</p><button type="button" className={button + ' mt-2'} onClick={() => { setSearch(''); setCategory(''); }}>Clear filters</button></div>}
      </section>
    </>
  );
}
