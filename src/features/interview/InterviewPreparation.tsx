'use client';

import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Check, ChevronDown, Copy, Loader2, Search, Shuffle, Sparkles } from 'lucide-react';
import { DIFFICULTIES, QUESTIONS, TOPICS, type QuestionItem } from './questions';

import type { RelatedThread } from './relatedThreads';

type Difficulty = (typeof DIFFICULTIES)[number];
type Topic = (typeof TOPICS)[number];
type Mode = 'bank' | 'practice';
type PracticeResult = { source: 'ai-live' | 'curated'; questions: QuestionItem[]; relatedThreads?: RelatedThread[]; aiStatus?: 'not-requested' | 'unavailable' | 'no-result' };
type PracticeState = { status: 'idle' } | { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; query: string; result: PracticeResult };

const STORAGE_KEY = 'devtoolkit_interview_mastered_v1';
const LIMIT = 320;
const EXAMPLES = [
  { label: 'React hooks', request: 'Practice React hooks with a scenario where an effect keeps re-running.' },
  { label: 'Frontend system design', request: 'Design a frontend for a product catalog with fast search and accessible filters.' },
  { label: 'JavaScript fundamentals', request: 'Explain closures and async JavaScript with small examples I can talk through.' },
];
const PANEL = 'rounded-2xl border border-slate-800 bg-slate-900/70';
const FIELD = 'min-h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus-visible:border-violet-400';
const SECONDARY = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50';
const PRIMARY = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-50';

function DifficultySelect({ id, value, onChange, disabled }: { id: string; value: Difficulty; onChange: (difficulty: Difficulty) => void; disabled?: boolean }) {
  return <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-slate-200">Difficulty</label>
    <select id={id} className={FIELD} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value as Difficulty)}>
      {DIFFICULTIES.map((item) => <option key={item} value={item}>{item === 'All' ? 'Any level' : item}</option>)}
    </select>
  </div>;
}

function QuestionCard({ item, practiced, onPractice, onAdapt, busy }: { item: QuestionItem; practiced?: boolean; onPractice?: () => void; onAdapt: () => void; busy: boolean }) {
  const [copyStatus, setCopyStatus] = useState('');
  const relatedTool = item.relatedTool && /^\/tools\/[a-z0-9-]+$/.test(item.relatedTool.href) ? item.relatedTool : null;
  async function copyExample() {
    if (!item.code) return;
    try { await navigator.clipboard.writeText(item.code); setCopyStatus('Copied'); }
    catch { setCopyStatus('Could not copy. You can select the code manually.'); }
  }
  const detailClass = 'group rounded-xl border border-slate-800 bg-slate-950/60';
  const summaryClass = 'flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-violet-200 [&::-webkit-details-marker]:hidden';
  return <article className={`${PANEL} min-w-0 p-4 sm:p-5`}>
    <div className="mb-2 flex flex-wrap gap-2 text-xs font-medium">
      <span className="rounded-full bg-violet-500/15 px-2.5 py-1 text-violet-200">{item.topic}</span>
      <span className="rounded-full bg-slate-800 px-2.5 py-1 text-slate-200">{item.difficulty}</span>
    </div>
    <h3 className="wrap-break-word text-base leading-snug font-semibold text-white sm:text-lg">{item.question}</h3>
    <div className="mt-4 grid min-w-0 gap-2">
      <details className={detailClass}>
        <summary className={summaryClass}>Reveal answer <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" /></summary>
        <div className="space-y-3 border-t border-slate-800 p-3">
          <p className="wrap-break-word whitespace-pre-line text-sm leading-6 text-slate-200">{item.answer}</p>
          {item.code && <div className="min-w-0 rounded-lg border border-slate-800 bg-slate-950">
            <div className="flex flex-wrap items-center gap-2 px-3 py-2">
              <span className="mr-auto text-xs font-medium text-slate-300">Code example</span>
              <button type="button" className={SECONDARY} onClick={() => void copyExample()}><Copy aria-hidden="true" className="size-3.5" /> Copy</button>
              <span className="text-xs text-slate-300" role="status">{copyStatus}</span>
            </div>
            <pre className="overflow-x-auto border-t border-slate-800 p-3 text-xs leading-5 text-slate-200"><code>{item.code}</code></pre>
          </div>}
          {relatedTool && <Link href={relatedTool.href} className="inline-flex items-center gap-1 text-sm text-violet-200 underline underline-offset-4">{relatedTool.label}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>}
        </div>
      </details>
      {item.followUp && <details className={detailClass}>
        <summary className={summaryClass}>Interviewer follow-up <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" /></summary>
        <p className="wrap-break-word border-t border-slate-800 p-3 text-sm leading-6 text-slate-200">{item.followUp}</p>
      </details>}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {onPractice && <button type="button" onClick={onPractice} aria-pressed={Boolean(practiced)} className={SECONDARY}>{practiced && <Check aria-hidden="true" className="size-4 text-emerald-300" />}{practiced ? 'Practiced' : 'Mark practiced'}</button>}
      <button type="button" onClick={onAdapt} disabled={busy} className={SECONDARY}><Sparkles aria-hidden="true" className="size-4 text-violet-300" /> Adapt this question</button>
    </div>
  </article>;
}

export default function InterviewPreparation() {
  const [mode, setMode] = useState<Mode>('bank');
  const [bankSearch, setBankSearch] = useState('');
  const [topic, setTopic] = useState<Topic>('All');
  const [bankLevel, setBankLevel] = useState<Difficulty>('All');
  const [order, setOrder] = useState(QUESTIONS);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const [prompt, setPrompt] = useState('');
  const [practiceLevel, setPracticeLevel] = useState<Difficulty>('All');
  const [practiceMode, setPracticeMode] = useState<'search' | 'ai'>('search');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [practice, setPractice] = useState<PracticeState>({ status: 'idle' });
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const shouldFocus = useRef(false);
  const busy = practice.status === 'loading';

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

  async function shareBank() {
    const url = new URL('/interview', window.location.origin);
    if (bankSearch.trim()) url.searchParams.set('q', bankSearch.trim());
    if (bankLevel !== 'All') url.searchParams.set('d', bankLevel);
    if (topic !== 'All') url.searchParams.set('topic', topic);
    try { await navigator.clipboard.writeText(url.toString()); setShareStatus('Bank link copied'); }
    catch { setShareStatus('Could not copy the link'); }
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
    setPracticeMode('ai');
    setPracticeLevel(item.difficulty);
    setPrompt(`Adapt this interview question into a practical scenario: ${item.question}`.slice(0, LIMIT));
    if (mode === 'practice') {
      promptRef.current?.scrollIntoView({ block: 'center' });
      promptRef.current?.focus({ preventScroll: true });
    } else {
      shouldFocus.current = true;
      setMode('practice');
    }
  }
  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = prompt.trim();
    const wantsAi = practiceMode === 'ai';
    if (busy || requestRef.current || query.length < 2 || query.length > LIMIT || (wantsAi && !adultConfirmed)) return;
    const controller = new AbortController();
    requestRef.current = controller;
    setPractice({ status: 'loading' });
    try {
      const response = await fetch('/api/interview-search', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, difficulty: practiceLevel, adultConfirmed: wantsAi && adultConfirmed }), signal: controller.signal,
      });
      const result = await response.json() as PracticeResult & { error?: string };
      if (!response.ok) throw new Error(result.error || 'Practice generation is unavailable. Try again or browse the question bank.');
      if ((result.source !== 'ai-live' && result.source !== 'curated') || !Array.isArray(result.questions)) throw new Error('Could not load your practice questions. Please try again.');
      setPractice({ status: 'ready', query, result });
    } catch (error) {
      if (!controller.signal.aborted) setPractice({ status: 'error', message: error instanceof Error ? error.message : 'Could not load your practice questions.' });
    } finally {
      requestRef.current = null;
    }
  }

  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
    <header className="mb-6 grid items-end gap-5 rounded-3xl border border-violet-500/20 bg-linear-to-br from-violet-950/45 via-slate-900/80 to-slate-900/60 p-5 sm:p-8 md:grid-cols-[1fr_15rem]">
      <div>
        <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-200"><BookOpen aria-hidden="true" className="size-4" /> Interview studio</p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Developer interview practice</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Use the question bank or build a practice set for your role, experience level, and the skills you want to work on.</p>
      </div>
      <div className="rounded-2xl border border-slate-700/70 bg-slate-950/60 p-4">
        <div className="flex justify-between gap-2 text-sm"><span className="text-slate-300">Bank progress</span><span className="font-semibold text-violet-200">{practicedCount} / {QUESTIONS.length}</span></div>
        <progress className="mt-2 h-2 w-full accent-violet-400" value={practicedCount} max={QUESTIONS.length} aria-label="Question bank practice progress" />
        <p className="mt-1 text-xs text-slate-400">Saved in this browser</p>
      </div>
    </header>

    <div role="group" aria-label="Practice mode" className="mb-5 grid grid-cols-2 gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-1.5 sm:max-w-md">
      <button type="button" aria-pressed={mode === 'bank'} onClick={() => setMode('bank')} className={mode === 'bank' ? PRIMARY : SECONDARY}><BookOpen aria-hidden="true" className="size-4 shrink-0" /> Question bank</button>
      <button type="button" aria-pressed={mode === 'practice'} onClick={() => setMode('practice')} className={mode === 'practice' ? PRIMARY : SECONDARY}><Sparkles aria-hidden="true" className="size-4 shrink-0" /> Custom practice</button>
    </div>

    {mode === 'bank' ? <section aria-labelledby="bank-heading">
      <div className={`${PANEL} p-4 sm:p-5`}>
        <h2 id="bank-heading" className="text-lg font-semibold text-white">Curated question bank</h2>
        <p className="mt-1 text-sm text-slate-300">Try answering first. Reveal the answer or follow-up for one question at a time.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
            <label htmlFor="interview-bank-search" className="block text-sm font-medium text-slate-200">Search question bank</label>
            <div className="relative"><Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" /><input id="interview-bank-search" type="search" value={bankSearch} maxLength={120} onChange={(event) => setBankSearch(event.target.value)} className={`${FIELD} pl-9`} placeholder="e.g., React effects" /></div>
          </div>
          <div className="space-y-1.5"><label htmlFor="interview-topic" className="block text-sm font-medium text-slate-200">Topic</label><select id="interview-topic" value={topic} onChange={(event) => setTopic(event.target.value as Topic)} className={FIELD}>{TOPICS.map((item) => <option key={item} value={item}>{item === 'All' ? 'All topics' : item}</option>)}</select></div>
          <DifficultySelect id="interview-bank-level" value={bankLevel} onChange={setBankLevel} />
        </div>
      </div>
      <div className="my-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-300" role="status">{filtered.length} {filtered.length === 1 ? 'question' : 'questions'}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={SECONDARY} onClick={shuffleBank}><Shuffle aria-hidden="true" className="size-4" /> Shuffle</button>
          <button type="button" className={SECONDARY} onClick={() => void shareBank()}>Share bank view</button>
          {(bankSearch || topic !== 'All' || bankLevel !== 'All') && <button type="button" className={SECONDARY} onClick={() => { setBankSearch(''); setTopic('All'); setBankLevel('All'); setShareStatus(''); }}>Clear filters</button>}
          <span className="self-center text-xs text-slate-300" role="status">{shareStatus}</span>
        </div>
      </div>
      {filtered.length ? <div className="grid min-w-0 gap-3">{filtered.map((item) => <QuestionCard key={item.id} item={item} practiced={mastered[item.id]} onPractice={() => setMastered((previous) => ({ ...previous, [item.id]: !previous[item.id] }))} onAdapt={() => adaptQuestion(item)} busy={busy} />)}</div> : <p className={`${PANEL} p-6 text-sm text-slate-300`}>No questions match these filters. Try fewer terms or switch to Custom practice.</p>}
    </section> : <section aria-labelledby="practice-heading">
      <form onSubmit={generate} className={`${PANEL} p-4 sm:p-5`}>
        <h2 id="practice-heading" className="text-lg font-semibold text-white">Create a practice set</h2>
        <p className="mt-1 text-sm text-slate-300">Tell us the role, topic, or scenario, or start with an example.</p>
        <div className="my-4 flex flex-wrap gap-2" aria-label="Example prompts">{EXAMPLES.map((example) => <button key={example.label} type="button" className={SECONDARY} disabled={busy} onClick={() => { setPractice({ status: 'idle' }); setPrompt(example.request); promptRef.current?.focus(); }}>{example.label}</button>)}</div>
        <label htmlFor="interview-practice-prompt" className="block text-sm font-medium text-slate-200">What do you want to practice?</label>
        <textarea ref={promptRef} id="interview-practice-prompt" autoComplete="off" className={`${FIELD} mt-1.5 resize-y`} rows={3} maxLength={LIMIT} required minLength={2} disabled={busy} value={prompt} onChange={(event) => { setPrompt(event.target.value); setPractice({ status: 'idle' }); }} aria-describedby="interview-practice-privacy" placeholder="e.g., Senior React questions about fixing a slow dashboard" />
        <fieldset disabled={busy} className="mt-4">
          <legend className="text-sm font-medium text-slate-200">How do you want to practice?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {([['search', 'Search existing Q&A'], ['ai', 'Generate with AI']] as const).map(([value, label]) =>
              <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-200 has-checked:border-violet-400 has-checked:bg-violet-500/10">
                <input type="radio" name="practice-mode" value={value} checked={practiceMode === value} onChange={() => { setPracticeMode(value); setAdultConfirmed(false); setPractice({ status: 'idle' }); }} className="size-4 shrink-0 accent-violet-500" />
                {label}
              </label>)}
          </div>
        </fieldset>
        <p id="interview-practice-privacy" className="mt-2 text-xs leading-5 text-slate-300">{practiceMode === 'ai' ? 'AI generation may send your request to Google Gemini.' : 'Search uses our question bank and looks for answered Stack Overflow threads using technical keywords, not your full prompt.'} Don&apos;t include personal information, secrets, or private code. <Link href="/privacy-policy" className="text-violet-200 underline underline-offset-4">Privacy details</Link></p>
        {practiceMode === 'ai' && <label className="mt-3 flex min-h-10 items-center gap-2 text-sm text-slate-200">
          <input type="checkbox" checked={adultConfirmed} disabled={busy} onChange={(event) => setAdultConfirmed(event.target.checked)} className="size-4 shrink-0 accent-violet-500" />
          I’m 18 or older and want to use AI generation
        </label>}
        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(10rem,15rem)_auto] sm:items-end sm:justify-between">
          <DifficultySelect id="interview-practice-level" value={practiceLevel} onChange={(level) => { setPracticeLevel(level); setPractice({ status: 'idle' }); }} disabled={busy} />
          <button type="submit" className={PRIMARY} disabled={busy || prompt.trim().length < 2 || (practiceMode === 'ai' && !adultConfirmed)}>{busy ? <Loader2 aria-hidden="true" className="size-4 motion-safe:animate-spin" /> : <Sparkles aria-hidden="true" className="size-4" />}{busy ? 'Preparing questions…' : practiceMode === 'ai' ? 'Generate AI questions' : 'Find practice questions'}</button>
        </div>
      </form>
      <p role="status" className="mt-4 text-sm text-slate-300">{busy ? 'Preparing your practice set…' : practice.status === 'ready' ? `${practice.result.questions.length} practice questions available.` : ''}</p>
      {practice.status === 'error' && <p role="alert" className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">{practice.message}</p>}
      {practice.status === 'ready' && <div className="mt-3 grid min-w-0 gap-3">
        <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-4">
          <h3 className="font-semibold text-white">{practice.result.source === 'ai-live' ? 'AI-generated practice set' : 'Question bank matches'}</h3>
          <p className="mt-1 wrap-break-word text-sm text-slate-200">{practice.query}</p>
          {practice.result.aiStatus === 'unavailable' && <p className="mt-2 text-sm text-amber-200">AI generation is unavailable right now. No AI questions were generated.</p>}
          {practice.result.aiStatus === 'no-result' && <p className="mt-2 text-sm text-amber-200">AI didn’t return usable questions for this request.</p>}
          <p className="mt-2 text-sm text-slate-300">{practice.result.source === 'ai-live' ? 'Use these to practice. Double-check important technical details.' : practice.result.questions.length ? 'These matches are from the question bank, not generated.' : 'No bank matches at this difficulty. Try Any level or check the related threads, if available.'}</p>
        </div>
        {practice.result.questions.map((item) => <QuestionCard key={`${practice.query}-${item.id}`} item={item} onAdapt={() => adaptQuestion(item)} busy={busy} />)}
        {!!practice.result.relatedThreads?.length && <section aria-labelledby="related-threads" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
          <h3 id="related-threads" className="text-base font-semibold text-white">Related answered threads</h3>
          <p className="mt-1 text-sm text-slate-300">Community Q&amp;A from Stack Overflow (Stack Exchange Network). These links are matched by topic, not interview level.</p>
          <ul className="mt-3 grid gap-2">
            {practice.result.relatedThreads.map((thread) => <li key={thread.url} className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <a href={thread.url} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-violet-200 underline underline-offset-4"><span className="wrap-break-word">{thread.title}</span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /><span className="sr-only"> (opens Stack Overflow in a new tab)</span></a>
              <p className="text-xs text-slate-400">Question by <a href={thread.authorUrl} rel="noreferrer" className="underline">{thread.author}</a> · <a href={'https://creativecommons.org/licenses/by-sa/' + thread.license.slice(-3) + '/'} rel="noreferrer" className="underline">{thread.license}</a></p>
            </li>)}
          </ul>
        </section>}
      </div>}
    </section>}
  </div>;
}
