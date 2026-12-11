'use client';

import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import CopyButton from '@/components/common/CopyButton';
import { EXAMPLES, exampleCode, runExample, type Example } from './effectLoop';

const box = 'min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5';
const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors';
const descriptions = {
  loop: 'The Effect depends on the array it replaces. Try running it before changing anything.',
  stale: 'An empty array avoids the loop but never updates the list after the search changes.',
  deps: 'React runs the Effect when the inputs it reads change. It still needs another render to store the result.',
  derive: 'The list is calculated from the current inputs in the same render. There’s no Effect to run.',
};

export default function EffectLoopLab() {
  const [selected, setSelected] = useState<Example>(EXAMPLES[0]);
  const [query, setQuery] = useState('React');
  const [run, setRun] = useState<ReturnType<typeof runExample> | null>(null);
  const code = exampleCode(selected);

  function reset() {
    setSelected(EXAMPLES[0]);
    setQuery('React');
    setRun(null);
  }

  return (
    <section id="try-it" aria-labelledby="lab-title" className="scroll-mt-24 rounded-2xl border border-border bg-inset/60 p-3 sm:p-5">
      <div className="mb-4 px-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Interactive lesson</p>
        <h2 id="lab-title" className="mt-1 text-xl font-semibold text-foreground sm:text-2xl">Change the dependencies and run it again</h2>
        <p className="mt-1 text-sm leading-6 text-subtle">This simulator uses four sample courses and a stable items list. It shows what happens on mount and then after the search changes. It stops a loop after five commits so the page won’t freeze.</p>
      </div>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className={box}>
          <fieldset>
            <legend className="font-semibold text-foreground">Pick a code change</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {EXAMPLES.map((example) => (
                <label key={example.id} className="relative min-w-0 cursor-pointer">
                  <input className="peer sr-only" type="radio" name="effect-example" checked={selected.id === example.id}
                    onChange={() => { setSelected(example); setRun(null); }} />
                  <span className={control + ' h-full w-full text-center peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring ' + (selected.id === example.id ? 'border-ring bg-brand-soft text-brand' : 'border-control-border text-foreground hover:bg-secondary')}>{example.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-3 min-h-12 text-sm leading-6 text-subtle">{descriptions[selected.id]}</p>
          <div className="mt-3 min-w-0 rounded-xl border border-border bg-inset">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-2 sm:px-3">
              <span className="font-mono text-xs font-semibold text-subtle">CourseList.jsx</span>
              <CopyButton key={selected.id} value={code} label="Copy code" />
            </div>
            <pre tabIndex={0} aria-label="Example React code" className="max-w-full overflow-x-auto p-3 text-xs leading-6 text-foreground sm:text-sm"><code>{code}</code></pre>
          </div>
        </div>
        <div className={box}>
          <form onSubmit={(event) => { event.preventDefault(); setRun(runExample(selected, query)); }}>
            <label htmlFor="course-query" className="font-semibold text-foreground">Search after mount</label>
            <input id="course-query" value={query} maxLength={48} autoComplete="off" onChange={(event) => { setQuery(event.target.value); setRun(null); }}
              className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-control-border bg-inset px-3 text-base text-foreground" />
            <p className="mt-2 text-sm text-subtle">Try React, CSS, or a search with no matches.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="submit" className={control + ' border-transparent bg-primary text-primary-foreground hover:bg-primary-hover'}><Play aria-hidden="true" className="size-4" /> Run example</button>
              <button type="button" onClick={reset} className={control + ' border-control-border text-foreground hover:bg-secondary'}><RotateCcw aria-hidden="true" className="size-4" /> Reset</button>
            </div>
          </form>
          <div className="mt-5 border-t border-border pt-4" aria-labelledby="run-result">
            <h3 id="run-result" className="font-semibold text-foreground">Run result</h3>
            <p role="status" className={'mt-1 text-sm ' + (run?.stopped || run?.stale ? 'text-danger' : 'text-subtle')}>
              {!run ? 'Run this example to see where it loops or settles.' : run.stopped ? 'Loop detected. Stopped after five commits.' : run.stale ? 'No loop, but the results are stale.' : 'Correct results. No loop.'}
            </p>
            {run && <>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div className="rounded-lg bg-inset p-3"><dt className="font-semibold">Shown courses</dt><dd className="mt-1 text-subtle">{run.stopped ? 'Search not reached' : run.visible.join(', ') || 'No matches'}</dd></div>
                <div className="rounded-lg bg-inset p-3"><dt className="font-semibold">Expected courses</dt><dd className="mt-1 text-subtle">{run.expected.join(', ') || 'No matches'}</dd></div>
              </dl>
              <p className="mt-4 text-sm font-semibold">Effect runs: {run.effectRuns}</p>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-subtle">
                {run.events.map((event, index) => <li key={index}>{event}</li>)}
              </ol>
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}
