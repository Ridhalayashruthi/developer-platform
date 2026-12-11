'use client';

import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Check, ChevronDown, Loader2, Search, Shuffle } from 'lucide-react';
import CopyButton from '@/components/common/CopyButton';
import { DIFFICULTIES, QUESTIONS, TOPICS, type QuestionItem } from './questions';

import type { RelatedThread } from './relatedThreads';

type Difficulty = (typeof DIFFICULTIES)[number];
type Topic = (typeof TOPICS)[number];
const TOPIC_GROUPS: { label: string; topics: Exclude<Topic, 'All'>[] }[] = [
  { label: 'Frontend', topics: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { label: 'Testing and delivery', topics: ['Testing', 'CI/CD', 'Docker', 'Kubernetes'] },
  { label: 'Engineering fundamentals', topics: ['System Design', 'DSA', 'Performance & Security'] },
];
type Mode = 'bank' | 'practice';
type PracticeResult = { questions: QuestionItem[]; community: { threads: RelatedThread[]; hasMore: boolean; unavailable: boolean }; references: { title: string; href: string; source: string }[] };
type PracticeState = { status: 'idle' } | { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; query: string; page: number; result: PracticeResult };

const STORAGE_KEY = 'devtoolkit_interview_mastered_v1';
const LIMIT = 320;
const EXAMPLES = [
  { label: 'CSS layout', request: 'Why can long text overflow a flex row even when the text item can shrink?' },
  { label: 'CI/CD pipeline', request: 'What should a frontend CI/CD pipeline check before deploying a pull request?' },
  { label: 'Kubernetes probes', request: 'What is the difference between readiness and liveness probes in Kubernetes?' },
  { label: 'Frontend system design', request: 'Design a frontend for a product catalog with fast search and accessible filters.' },
  { label: 'JavaScript fundamentals', request: 'Explain closures and async JavaScript with small examples I can talk through.' },
];
const PANEL = 'rounded-2xl border border-border bg-card/70';
const FIELD = 'min-h-11 w-full rounded-xl border border-control-border bg-inset px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring';
const SECONDARY = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-control-border bg-inset/60 px-3 py-2 text-sm font-medium text-foreground hover:border-control-border hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50';
const PRIMARY = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50';
const TOPIC_BUTTON = 'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-xl border border-control-border bg-card px-3 py-2 text-sm font-medium leading-5 text-foreground transition-colors hover:bg-secondary aria-pressed:border-ring aria-pressed:bg-brand-soft aria-pressed:text-brand';

function DifficultySelect({ id, value, onChange, disabled }: { id: string; value: Difficulty; onChange: (difficulty: Difficulty) => void; disabled?: boolean }) {
  return <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-foreground">Difficulty</label>
    <select id={id} className={FIELD} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value as Difficulty)}>
      {DIFFICULTIES.map((item) => <option key={item} value={item}>{item === 'All' ? 'Any level' : item}</option>)}
    </select>
  </div>;
}

function QuestionCard({ item, practiced, onPractice, onAdapt, busy }: { item: QuestionItem; practiced?: boolean; onPractice?: () => void; onAdapt: () => void; busy: boolean }) {
  const relatedTool = item.relatedTool && /^\/tools\/[a-z0-9-]+$/.test(item.relatedTool.href) ? item.relatedTool : null;
  const detailClass = 'group rounded-xl border border-border bg-inset/60';
  const summaryClass = 'flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-brand [&::-webkit-details-marker]:hidden';
  return <article className={`${PANEL} min-w-0 p-4 sm:p-5`}>
    <div className="mb-2 flex flex-wrap gap-2 text-xs font-medium">
      <span className="rounded-full bg-brand-soft/60 px-2.5 py-1 text-brand">{item.topic}</span>
      <span className="rounded-full bg-secondary px-2.5 py-1 text-foreground">{item.difficulty}</span>
    </div>
    <h3 className="wrap-break-word text-base leading-snug font-semibold text-foreground sm:text-lg">{item.question}</h3>
    <div className="mt-4 grid min-w-0 gap-2">
      <details className={detailClass}>
        <summary className={summaryClass}>Reveal answer <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" /></summary>
        <div className="space-y-3 border-t border-border p-3">
          <p className="wrap-break-word whitespace-pre-line text-sm leading-6 text-foreground">{item.answer}</p>
          {item.code && <div className="min-w-0 rounded-lg border border-border bg-inset">
            <div className="flex flex-wrap items-center gap-2 px-3 py-2">
              <span className="mr-auto text-xs font-medium text-subtle">Code example</span>
              <CopyButton className={SECONDARY} value={item.code} label='Copy' accessibleLabel='Copy code example' />
            </div>
            <pre className="overflow-x-auto border-t border-border p-3 text-xs leading-5 text-foreground"><code>{item.code}</code></pre>
          </div>}
          {relatedTool && <Link href={relatedTool.href} className="inline-flex items-center gap-1 text-sm text-brand underline underline-offset-4">{relatedTool.label}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>}
        </div>
      </details>
      {item.followUp && <details className={detailClass}>
        <summary className={summaryClass}>Interviewer follow-up <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" /></summary>
        <p className="wrap-break-word border-t border-border p-3 text-sm leading-6 text-foreground">{item.followUp}</p>
      </details>}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {onPractice && <button type="button" onClick={onPractice} aria-pressed={Boolean(practiced)} className={SECONDARY}>{practiced && <Check aria-hidden="true" className="size-4 text-success" />}{practiced ? 'Practiced' : 'Mark practiced'}</button>}
      <button type="button" onClick={onAdapt} disabled={busy} className={SECONDARY}><Search aria-hidden="true" className="size-4" /> Find related questions</button>
    </div>
  </article>;
}

export default function InterviewPreparation() {
  const [mode, setMode] = useState<Mode>('practice');
  const [bankSearch, setBankSearch] = useState('');
  const [topic, setTopic] = useState<Topic>('All');
  const [bankLevel, setBankLevel] = useState<Difficulty>('All');
  const [order, setOrder] = useState(QUESTIONS);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [practiceLevel, setPracticeLevel] = useState<Difficulty>('All');
  const [visibleBank, setVisibleBank] = useState(8);
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState('');
  const [practice, setPractice] = useState<PracticeState>({ status: 'idle' });
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const shouldFocus = useRef(false);
  const busy = practice.status === 'loading' || loadingMore;

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
        if (saved && typeof saved === 'object' && !Array.isArray(saved)) setMastered(saved);
      } catch { /* Browser storage is optional. */ }
      setProgressLoaded(true);
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const d = params.get('d') as Difficulty | null;
      const t = params.get('topic') as Topic | null;
      if (q || d || t || params.get('mode') === 'bank') setMode('bank');
      if (q) setBankSearch(q.slice(0, 120));
      if (d && DIFFICULTIES.includes(d)) setBankLevel(d);
      if (t && TOPICS.includes(t)) setTopic(t);
    });
    return () => { active = false; requestRef.current?.abort(); };
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mastered)); } catch { /* Optional. */ }
  }, [mastered, progressLoaded]);

  useEffect(() => {
    if (mode === 'practice' && shouldFocus.current) {
      shouldFocus.current = false;
      promptRef.current?.focus();
    }
  }, [mode]);

  const filtered = useMemo(() => {
    const terms = bankSearch.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return order.filter((item) => {
      if (topic !== 'All' && item.topic !== topic) return false;
      if (bankLevel !== 'All' && item.difficulty !== bankLevel) return false;
      const searchable = `${item.topic} ${item.question} ${item.answer} ${item.followUp} ${item.code ?? ''}`.toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [order, bankSearch, bankLevel, topic]);
  const practicedCount = QUESTIONS.filter((item) => mastered[item.id]).length;

  function bankShareUrl() {
    const url = new URL('/interview', window.location.origin);
    url.searchParams.set('mode', 'bank');
    if (bankSearch.trim()) url.searchParams.set('q', bankSearch.trim());
    if (bankLevel !== 'All') url.searchParams.set('d', bankLevel);
    if (topic !== 'All') url.searchParams.set('topic', topic);
    return url.toString();
  }
  function shuffleBank() {
    const shuffled = [...order];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setOrder(shuffled);
  }
  function adaptQuestion(item: QuestionItem) {
    if (busy) return;
    setPractice({ status: 'idle' });
    setPracticeLevel(item.difficulty);
    setPrompt(`${item.topic} ${item.question}`.slice(0, LIMIT));
    if (mode === 'practice') {
      promptRef.current?.scrollIntoView({ block: 'center' });
      promptRef.current?.focus({ preventScroll: true });
    } else {
      shouldFocus.current = true;
      setMode('practice');
    }
  }
  async function runSearch(query: string, page: number, signal: AbortSignal): Promise<PracticeResult> {
    const response = await fetch('/api/interview-search', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, difficulty: practiceLevel, page }), signal,
    });
    const result = await response.json() as PracticeResult & { error?: string };
    if (!response.ok) throw new Error(result.error || 'Could not search right now.');
    if (!Array.isArray(result.questions) || !Array.isArray(result.community?.threads) || !Array.isArray(result.references))
      throw new Error('Could not load search results.');
    return result;
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = prompt.trim();
    if (busy || requestRef.current || query.length < 2 || query.length > LIMIT) return;
    const controller = new AbortController();
    requestRef.current = controller;
    setVisibleBank(8);
    setMoreError('');
    setPractice({ status: 'loading' });
    try {
      const result = await runSearch(query, 1, controller.signal);
      setPractice({ status: 'ready', query, page: 1, result });
    } catch (error) {
      if (!controller.signal.aborted) setPractice({ status: 'error', message: error instanceof Error ? error.message : 'Could not load search results.' });
    } finally {
      requestRef.current = null;
    }
  }

  async function loadMoreThreads() {
    if (busy || requestRef.current || practice.status !== 'ready' || !practice.result.community.hasMore) return;
    const controller = new AbortController();
    requestRef.current = controller;
    setLoadingMore(true);
    setMoreError('');
    try {
      const page = practice.page + 1;
      const next = await runSearch(practice.query, page, controller.signal);
      if (next.community.unavailable && !next.community.threads.length) {
        setMoreError('Community results are temporarily unavailable. Try again shortly.');
        return;
      }
      const unique = new Map(practice.result.community.threads.map((thread) => [thread.url.split('#')[0], thread]));
      for (const thread of next.community.threads) if (!unique.has(thread.url.split('#')[0])) unique.set(thread.url.split('#')[0], thread);
      setPractice({ ...practice, page, result: { ...practice.result, community: { ...next.community, threads: [...unique.values()] } } });
    } catch {
      if (!controller.signal.aborted) setMoreError('Could not load more results. Try again shortly.');
    } finally {
      requestRef.current = null;
      setLoadingMore(false);
    }
  }

  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
    <header className="relative mb-5 overflow-hidden rounded-3xl border border-ring/20 bg-linear-to-br from-brand-soft/60 via-card to-inset px-5 py-6 sm:px-9 sm:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 size-64 rounded-full bg-info-soft/70 blur-3xl" />
      <div className="relative grid items-end gap-5 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-ring/30 bg-brand-soft/60 px-3 py-1 text-xs font-semibold text-brand"><BookOpen aria-hidden="true" className="size-3.5" /> Interview studio</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">Practice your next interview</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground sm:text-base">Practise frontend fundamentals, frameworks, testing, and deployment. Try the question bank for sample answers and follow-ups, or search for a specific problem.</p>
        </div>
        <div className="rounded-2xl border border-border bg-inset/60 p-3 sm:min-w-44">
          <div className="flex items-baseline justify-between gap-2 text-xs"><span className="text-subtle">Bank progress</span><span className="font-semibold text-brand">{practicedCount} / {QUESTIONS.length}</span></div>
          <progress className="mt-2 block h-2 w-full accent-violet-400" value={practicedCount} max={QUESTIONS.length} aria-label="Question bank practice progress" />
        </div>
      </div>
    </header>

    <section aria-labelledby="browse-topics" className="mb-5 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h2 id="browse-topics" className="text-base font-semibold text-foreground">Practice by topic</h2>
      <p className="mt-1 text-sm text-subtle">Pick a topic to open its questions and sample answers.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {TOPIC_GROUPS.map((group) => (
          <fieldset key={group.label} className="min-w-0">
            <legend className="mb-2 text-sm font-semibold text-foreground">{group.label}</legend>
            <div className="flex flex-wrap gap-2">
              {group.topics.map((item) => (
                <button key={item} type="button" className={TOPIC_BUTTON} aria-pressed={mode === 'bank' && topic === item}
                  onClick={() => { setBankSearch(''); setBankLevel('All'); setTopic(item); setMode('bank'); }}>
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </section>

    <div role="group" aria-label="Practice mode" className="mb-4 grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card/70 p-1.5 sm:max-w-md">
      <button type="button" aria-pressed={mode === 'practice'} onClick={() => setMode('practice')} className={mode === 'practice' ? PRIMARY : SECONDARY}><Search aria-hidden="true" className="size-4 shrink-0" /> Search Q&amp;A</button>
      <button type="button" aria-pressed={mode === 'bank'} onClick={() => setMode('bank')} className={mode === 'bank' ? PRIMARY : SECONDARY}><BookOpen aria-hidden="true" className="size-4 shrink-0" /> Question bank</button>
    </div>

    {mode === 'bank' ? <section aria-labelledby="bank-heading">
      <div className={`${PANEL} p-4 sm:p-5`}>
        <h2 id="bank-heading" className="text-lg font-semibold text-foreground">Curated question bank</h2>
        <p className="mt-1 text-sm text-subtle">Try answering first. Reveal the answer or follow-up for one question at a time.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
            <label htmlFor="interview-bank-search" className="block text-sm font-medium text-foreground">Search question bank</label>
            <div className="relative"><Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><input id="interview-bank-search" type="search" value={bankSearch} maxLength={120} onChange={(event) => setBankSearch(event.target.value)} className={`${FIELD} pl-9`} placeholder="e.g., responsive images or readiness probes" /></div>
          </div>
          <div className="space-y-1.5"><label htmlFor="interview-topic" className="block text-sm font-medium text-foreground">Topic</label><select id="interview-topic" value={topic} onChange={(event) => setTopic(event.target.value as Topic)} className={FIELD}>{TOPICS.map((item) => <option key={item} value={item}>{item === 'All' ? 'All topics' : item}</option>)}</select></div>
          <DifficultySelect id="interview-bank-level" value={bankLevel} onChange={setBankLevel} />
        </div>
      </div>
      <div className="my-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-subtle" role="status">{filtered.length} {filtered.length === 1 ? 'question' : 'questions'}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={SECONDARY} onClick={shuffleBank}><Shuffle aria-hidden="true" className="size-4" /> Shuffle</button>
          <CopyButton key={JSON.stringify([bankSearch, bankLevel, topic])} className={SECONDARY} value={bankShareUrl} label='Share bank view' />
          {(bankSearch || topic !== 'All' || bankLevel !== 'All') && <button type="button" className={SECONDARY} onClick={() => { setBankSearch(''); setTopic('All'); setBankLevel('All'); }}>Clear filters</button>}
        </div>
      </div>
      {filtered.length ? <div className="grid min-w-0 gap-3">{filtered.map((item) => <QuestionCard key={item.id} item={item} practiced={mastered[item.id]} onPractice={() => setMastered((previous) => ({ ...previous, [item.id]: !previous[item.id] }))} onAdapt={() => adaptQuestion(item)} busy={busy} />)}</div> : <p className={`${PANEL} p-6 text-sm text-subtle`}>No questions match these filters. Try fewer terms or switch to Custom practice.</p>}
    </section> : <section aria-labelledby="practice-heading">
      <form onSubmit={search} className={`${PANEL} p-4 sm:p-5`}>
        <h2 id="practice-heading" className="text-lg font-semibold text-foreground">Find interview questions and answers</h2>
        <p className="mt-1 text-sm text-subtle">Search by topic or scenario, or start with an example.</p>
        <div className="my-4 flex flex-wrap gap-2" aria-label="Example prompts">{EXAMPLES.map((example) => <button key={example.label} type="button" className={SECONDARY} disabled={busy} onClick={() => { setPractice({ status: 'idle' }); setPrompt(example.request); promptRef.current?.focus(); }}>{example.label}</button>)}</div>
        <label htmlFor="interview-practice-prompt" className="block text-sm font-medium text-foreground">What do you want to practice?</label>
        <textarea ref={promptRef} id="interview-practice-prompt" autoComplete="off" className={`${FIELD} mt-1.5 resize-y`} rows={3} maxLength={LIMIT} required minLength={2} disabled={busy} value={prompt} onChange={(event) => { setPrompt(event.target.value); setPractice({ status: 'idle' }); }} aria-describedby="interview-practice-privacy" placeholder="e.g., React effects that run twice" />
        <p id="interview-practice-privacy" className="mt-2 text-xs leading-5 text-subtle">Only selected technical keywords are shared with community search. Don&apos;t enter personal information, secrets, or private code. <Link href="/privacy-policy" className="text-brand underline underline-offset-4">Privacy details</Link></p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(10rem,15rem)_auto] sm:items-end sm:justify-between">
          <DifficultySelect id="interview-practice-level" value={practiceLevel} onChange={(level) => { setPracticeLevel(level); setPractice({ status: 'idle' }); }} disabled={busy} />
          <button type="submit" className={PRIMARY} disabled={busy || prompt.trim().length < 2}>{practice.status === 'loading' ? <Loader2 aria-hidden="true" className="size-4 motion-safe:animate-spin" /> : <Search aria-hidden="true" className="size-4" />}{practice.status === 'loading' ? 'Searching…' : 'Search questions'}</button>
        </div>
      </form>
      <p role="status" className="mt-4 text-sm text-subtle">{practice.status === 'loading' ? 'Searching for questions…' : practice.status === 'ready' ? `${practice.result.questions.length} bank matches · ${practice.result.community.threads.length} community threads` : ''}</p>
      {practice.status === 'error' && <p role="alert" className="mt-3 rounded-xl border border-danger/45 bg-danger-soft/70 p-3 text-sm text-danger">{practice.message}</p>}
      {practice.status === 'ready' && <div className="mt-3 grid min-w-0 gap-3">
        <nav aria-label="Jump to result type" className="flex min-w-0 flex-wrap items-center gap-2 rounded-xl border border-border bg-inset/60 p-2.5">
          <a className={SECONDARY} href="#bank-matches">Question bank <span className="text-brand">{practice.result.questions.length}</span></a>
          <a className={SECONDARY} href="#related-threads">Community answers <span className="text-brand">{practice.result.community.threads.length}</span></a>
          {!!practice.result.references.length && <a className={SECONDARY} href="#practice-references">Official references <span className="text-brand">{practice.result.references.length}</span></a>}
        </nav>
        <section aria-labelledby="bank-matches" className="rounded-xl border border-ring/30 bg-brand-soft/60 p-4">
          <h3 id="bank-matches" className="scroll-mt-24 font-semibold text-foreground">Question bank matches</h3>
          <p className="mt-1 wrap-break-word text-sm text-foreground">{practice.query}</p>
          {!practice.result.questions.length && <p className="mt-2 text-sm text-subtle">No bank matches. Try Any level or search with a shorter topic.</p>}
        </section>
        {practice.result.questions.slice(0, visibleBank).map((item) => <QuestionCard key={item.id} item={item} onAdapt={() => adaptQuestion(item)} busy={busy} />)}
        {visibleBank < practice.result.questions.length && <button type="button" className={SECONDARY} onClick={() => setVisibleBank((value) => value + 8)}>Show more bank questions</button>}
        <section aria-labelledby="related-threads" className={`${PANEL} p-4 sm:p-5`}>
          <h3 id="related-threads" className="scroll-mt-24 text-base font-semibold text-foreground">Answered community questions</h3>
          <p className="mt-1 text-sm text-subtle">From the Stack Exchange Network. Community threads are matched by topic, not interview level.</p>
          {!!practice.result.community.threads.length && <ul className="mt-3 grid gap-2 lg:grid-cols-2">
            {practice.result.community.threads.map((thread) => <li key={thread.url} className="min-w-0 rounded-xl border border-border bg-inset/60 p-3 transition-colors hover:border-control-border">
              <a href={thread.url} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-brand underline underline-offset-4"><span className="wrap-break-word">{thread.title}</span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /><span className="sr-only"> (opens the accepted answer in a new tab)</span></a>
              <p className="text-xs text-muted-foreground">{thread.site} · Question by <a href={thread.authorUrl} rel="noreferrer" className="underline">{thread.author}</a> · <a href={'https://creativecommons.org/licenses/by-sa/' + thread.license.slice(-3) + '/'} rel="noreferrer" className="underline">{thread.license}</a></p>
            </li>)}
          </ul>}
          {!practice.result.community.threads.length && !practice.result.community.unavailable && <p className="mt-3 text-sm text-subtle">No answered threads found. Try a specific technology or concept.</p>}
          {practice.result.community.unavailable && <p className="mt-3 text-sm text-subtle">Some community results couldn’t load. You can still use the question bank and references.</p>}
          {practice.result.community.hasMore && <button type="button" className={`${SECONDARY} mt-3`} disabled={busy} onClick={() => void loadMoreThreads()}>{loadingMore ? 'Loading…' : 'Load more answered questions'}</button>}
          {!!moreError && <p role="status" className="mt-3 text-sm text-subtle">{moreError}</p>}
        </section>
        {!!practice.result.references.length && <section aria-labelledby="practice-references" className={`${PANEL} p-4 sm:p-5`}>
          <h3 id="practice-references" className="scroll-mt-24 text-base font-semibold text-foreground">Official references</h3>
          <ul className="mt-2 grid gap-1">{practice.result.references.map((ref) => <li key={ref.href}><a href={ref.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm text-brand underline underline-offset-4">{ref.title} <span className="text-subtle">({ref.source})</span><ArrowUpRight aria-hidden="true" className="size-4" /><span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
        </section>}
      </div>}
    </section>}
  </div>;
}
