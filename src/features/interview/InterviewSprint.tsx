'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QUESTIONS, TOPICS, DIFFICULTIES, type QuestionItem } from './questions';
import { CopyOutput, panel, primaryAction, secondaryAction } from '../tools/data-conversion/ToolActions';

type Topic = (typeof TOPICS)[number];
type Difficulty = (typeof DIFFICULTIES)[number];
type Rating = 'confident' | 'review';
type Rated = { item: QuestionItem; rating: Rating };

const field = 'mt-2 min-h-11 w-full rounded-lg border border-control-border bg-card px-3 text-foreground';
export default function InterviewSprint() {
  const [topic, setTopic] = useState<Topic>('React');
  const [level, setLevel] = useState<Difficulty>('All');
  const [session, setSession] = useState<QuestionItem[] | null>(null);
  const [rated, setRated] = useState<Rated[]>([]);
  const [revealed, setRevealed] = useState(false);
  const available = QUESTIONS.filter(item => (topic==='All'||item.topic===topic) && (level==='All'||item.difficulty===level));
  const current = session?.[rated.length];
  const complete = Boolean(session && rated.length===session.length);
  const review = rated.filter(item=>item.rating==='review');
  function begin() {
    const pool = [...available];
    for (let index=pool.length-1;index>0;index--) {
      const swap = Math.floor(Math.random()*(index+1));
      [pool[index],pool[swap]]=[pool[swap],pool[index]];
    }
    setSession(pool.slice(0,5)); setRated([]); setRevealed(false);
  }
  function reset() { setSession(null); setRated([]); setRevealed(false); }
  function rate(rating: Rating) {
    if (!current || !revealed) return;
    setRated(previous=>[...previous,{item:current,rating}]);setRevealed(false);
  }
  const summary = ['# Interview review plan','',`${rated.length-review.length}/${rated.length} questions self-rated confident.`,...review.map(({item})=>'- '+item.topic+': '+item.question)].join('\n');
  return <div className="mx-auto max-w-3xl space-y-4">
    {!session && <div className={panel}>
      <h2 className="text-xl font-semibold">Set up your sprint</h2>
      <p className="mt-2 text-sm leading-6 text-subtle">Practice up to five existing curated questions one at a time. Answer aloud, reveal the worked answer, and decide whether you need more review. No automated scoring, recording, or AI generation.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="sprint-topic" className="font-semibold text-sm">Topic</label><select className={field} id="sprint-topic" value={topic} onChange={e=>setTopic(e.target.value as Topic)}>{TOPICS.map(t=><option key={t} value={t}>{t==='All'?'Mixed topics':t}</option>)}</select></div>
        <div><label htmlFor="sprint-level" className="font-semibold text-sm">Difficulty</label><select className={field} id="sprint-level" value={level} onChange={e=>setLevel(e.target.value as Difficulty)}>{DIFFICULTIES.map(d=><option key={d} value={d}>{d==='All'?'Any level':d}</option>)}</select></div>
      </div>
      <p role="status" className="mt-4 text-sm text-subtle">{available.length ? `${Math.min(5,available.length)} questions available for this sprint.` : 'No questions match these filters. Try another topic or level.'}</p>
      <button className={primaryAction+' mt-4'} type="button" onClick={begin} disabled={!available.length}>Start sprint</button>
    </div>}
    {session && current && !complete && <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm font-semibold text-brand">Question {rated.length+1} of {session.length}</p>
        <button type="button" className={secondaryAction} onClick={reset}>End sprint</button>
      </div>
      <progress aria-label="Questions self-rated" value={rated.length} max={session.length} className="mt-3 h-2 w-full accent-current text-brand"/>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{current.topic} · {current.difficulty}</p>
      <h2 className="mt-2 text-xl font-semibold leading-8">{current.question}</h2>
      <p className="mt-3 text-sm leading-6 text-subtle">Explain your answer aloud first. Try to give a practical example.</p>
      {!revealed ? <button type="button" className={primaryAction+' mt-5'} onClick={()=>setRevealed(true)}>Reveal worked answer</button> : <div className="mt-5 space-y-3 rounded-xl border border-border bg-inset p-4">
        <h3 className="font-semibold text-brand">Worked answer</h3>
        <p className="whitespace-pre-line break-words text-sm leading-6">{current.answer}</p>
        {current.code && <pre className="overflow-x-auto rounded-lg border border-border bg-card p-3 font-mono text-xs leading-6"><code>{current.code}</code></pre>}
        {current.followUp && <><h3 className="font-semibold text-sm">Follow-up</h3><p className="text-sm leading-6 text-subtle">{current.followUp}</p></>}
        <p className="text-sm font-semibold">How did you do?</p>
        <div className="flex flex-wrap gap-2"><button className={primaryAction} type="button" onClick={()=>rate('confident')}>Confident</button><button className={secondaryAction} type="button" onClick={()=>rate('review')}>Needs review</button></div>
      </div>}
    </div>}
    {complete && session && <div className={panel}>
      <p className="text-sm font-semibold text-brand">Sprint complete</p>
      <h2 className="mt-2 text-2xl font-semibold">{rated.length-review.length} of {rated.length} self-rated confident</h2>
      <p className="mt-2 text-sm text-subtle">These are your own ratings, not a formal assessment. Your sprint results are held only in memory while this page stays open.</p>
      <h3 className="mt-5 text-lg font-semibold">Topics to revisit</h3>
      {review.length ? <ul className="mt-3 space-y-2">{review.map(({item})=><li key={item.id} className="rounded-lg border border-border bg-inset p-3 text-sm"><span className="font-semibold text-brand">{item.topic}: </span>{item.question}</li>)}</ul>:<p className="mt-2 text-sm text-subtle">No questions were marked for review.</p>}
      <div className="mt-5 flex flex-wrap gap-2"><CopyOutput value={summary} label="Copy review plan"/><button type="button" className={primaryAction} onClick={reset}>Start another sprint</button><Link href="/interview" className={secondaryAction}>Browse question bank</Link></div>
    </div>}
    <p className="text-xs leading-5 text-muted-foreground">The sprint works locally and does not send your answers or ratings to a server. Site analytics may record the production page visit.</p>
  </div>;
}
