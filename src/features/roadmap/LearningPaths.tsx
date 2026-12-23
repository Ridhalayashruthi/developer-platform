'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { LEGACY_SITE_URL, SITE_URL } from '@/lib/site-url';
import { ArrowDown, ArrowUpRight, Braces, Check, Download, ExternalLink, Map, Network, Server, Sparkles, Upload } from 'lucide-react';
import CopyButton from '@/components/common/CopyButton';
import Container from '@/components/common/Container';
import { MAX_BACKUP_BYTES, PATHS, STORAGE_KEY, readBackup, readProgress, type Progress, type RoadmapTrack } from './roadmaps';

const icons = { frontend: Braces, backend: Server, devops: Network, ai: Sparkles };
const panel = 'rounded-2xl border border-border bg-card p-4 sm:p-6';
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50';
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover';
const formatHours = (track: RoadmapTrack) =>
  track.milestones.reduce((total, item) => total + Number.parseInt(item.hours, 10), 0);
const countSteps = (track: RoadmapTrack, progress: Progress) =>
  track.milestones.filter((_, index) => progress[`${track.id}-${index}`]).length;

export default function LearningPaths() {
  const [completed, setCompleted] = useState<Progress>({});
  const currentProgress = useRef<Progress>({});
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(PATHS[0].id);
  const [pendingOnly, setPendingOnly] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [notice, setNotice] = useState<{ text: string; error?: boolean } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const progress = readProgress(JSON.parse(stored));
          if (!progress) throw new Error('Invalid saved progress');
          currentProgress.current = progress;
          setCompleted(progress);
        }
        const hash = window.location.hash.slice(1);
        if (PATHS.some((track) => track.id === hash)) setSelected(hash);
      } catch {
        setNotice({ text: 'Saved progress could not be read in this browser.', error: true });
      } finally {
        setReady(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const track = PATHS.find((item) => item.id === selected) ?? PATHS[0];
  const done = countSteps(track, completed);
  const next = track.milestones.findIndex((_, index) => !completed[`${track.id}-${index}`]);
  const total = PATHS.reduce((sum, item) => sum + item.milestones.length, 0);
  const totalDone = PATHS.reduce((sum, item) => sum + countSteps(item, completed), 0);
  const percent = Math.round((done / track.milestones.length) * 100);

  function persist(progress: Progress, message?: string) {
    currentProgress.current = progress;
    setCompleted(progress);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      setNotice(message ? { text: message } : null);
    } catch {
      setNotice({ text: 'Browser storage is unavailable. Export a backup to keep this session’s progress.', error: true });
    }
  }

  function toggle(key: string) {
    const progress = { ...currentProgress.current };
    if (progress[key]) delete progress[key];
    else progress[key] = true;
    persist(progress);
  }

  function chooseTrack(id: string) {
    setSelected(id);
    setNotice(null);
    window.history.replaceState(window.history.state, '', '#' + id);
  }

  function progressSummary() {
    const names = track.milestones.filter((_, index) => completed[`${track.id}-${index}`]).map((item) => '• ' + item.label);
    const url = new URL('/roadmaps', SITE_URL);
    url.hash = track.id;
    return [`${track.title}: ${done}/${track.milestones.length} milestones complete (${percent}%)`, ...names, url.toString()].join('\n');
  }

  function exportProgress() {
    const backup = JSON.stringify({ app: 'DevWorkKit', exportedAt: new Date().toISOString(), progress: completed }, null, 2);
    const url = URL.createObjectURL(new Blob([backup], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'devworkkit-roadmap-progress.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice({ text: 'Progress backup downloaded.' });
  }

  async function importProgress(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      setNotice({ text: 'This backup is too large. Select a DevWorkKit JSON backup under 32 KB.', error: true });
      return;
    }
    try {
      const progress = readBackup(JSON.parse(await file.text()));
      if (!progress) throw new Error('Invalid roadmap backup');
      persist({ ...currentProgress.current, ...progress }, 'Backup imported. Existing milestones were kept.');
    } catch {
      setNotice({ text: 'Could not read this roadmap backup. Your progress was not changed.', error: true });
    }
  }

  function continueTrack() {
    if (next < 0) return;
    const step = document.getElementById(`milestone-${track.id}-${next}`);
    step?.focus({ preventScroll: true });
    step?.scrollIntoView({ block: 'center' });
  }

  return (
    <Container>
      <div className="mx-auto max-w-5xl space-y-5 py-8 sm:space-y-6 sm:py-12">
        <header>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft/65 text-brand"><Map className="size-5" /></span>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Developer career roadmaps</h1>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-7 text-subtle">Pick a track, work through practical milestones, and finish with a portfolio project. Progress is stored in this browser.</p>
        </header>

        <details className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-subtle">
          <summary className="cursor-pointer font-semibold text-foreground">Moving from DevToolkit Hub?</summary>
          <p className="mt-2 leading-6">Saved roadmap milestones are tied to your website address. <a href={`${LEGACY_SITE_URL}/roadmaps?legacy-progress=1`} className="font-semibold text-brand underline">Open your old roadmap</a>, export a backup, then <a href={`${SITE_URL}/roadmaps`} className="font-semibold text-brand underline">open the new roadmap</a> and import it. Nothing is uploaded.</p>
        </details>

        <section aria-labelledby="track-chooser" className={panel}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="track-chooser" className="text-lg font-semibold">Choose a learning track</h2>
            <p className="text-sm text-subtle">{totalDone} of {total} milestones complete</p>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Learning track">
            {PATHS.map((item) => {
              const Icon = icons[item.id as keyof typeof icons] ?? Map;
              return (
                <button
                  key={item.id} type="button" onClick={() => chooseTrack(item.id)}
                  aria-pressed={selected === item.id} aria-controls="selected-roadmap"
                  className={`flex min-h-14 items-center gap-3 rounded-xl border p-3 text-left transition-colors ${selected === item.id ? 'border-ring bg-brand-soft/60' : 'border-border bg-inset/60 hover:border-control-border'}`}
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-brand" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-subtle">{formatHours(item)} hrs of milestones</span>
                  </span>
                  <span className="shrink-0 text-xs font-medium tabular-nums text-subtle">{countSteps(item, completed)}/{item.milestones.length}<span className="sr-only"> complete</span></span>
                </button>
              );
            })}
          </div>
        </section>

        <section id="selected-roadmap" aria-labelledby="selected-roadmap-heading" className={panel}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-xl space-y-1.5">
              <h2 id="selected-roadmap-heading" className="text-xl font-semibold tracking-tight">{track.title}</h2>
              <p className="text-sm leading-6 text-subtle">{track.description}</p>
              <p className="text-xs text-muted-foreground">Suggested pace: {track.duration.toLowerCase()}</p>
            </div>
            {ready && next >= 0 && (
              <button type="button" className={primary} onClick={continueTrack}>
                {done ? 'Continue learning' : 'Start first milestone'} <ArrowDown aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>

          <div className="mt-5 rounded-xl border border-border bg-inset/60 p-3 sm:p-4">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="font-medium">{done} of {track.milestones.length} complete</span>
              <span className="font-semibold text-brand">{percent}%</span>
            </div>
            <progress className="mt-2 block h-2 w-full accent-brand" aria-label={track.title + ' progress'} value={done} max={track.milestones.length} />
          </div>

          <div className="mt-5 flex items-center justify-between gap-2">
            <h3 className="font-semibold">Milestones</h3>
            <label className="flex min-h-11 items-center gap-2 text-sm text-subtle">
              <input type="checkbox" checked={pendingOnly} onChange={(event) => setPendingOnly(event.target.checked)} className="size-4 accent-brand" />
              Show unfinished only
            </label>
          </div>
          <ol className="mt-2 space-y-2.5">
            {track.milestones.map((step, index) => {
              const key = `${track.id}-${index}`;
              const checked = Boolean(completed[key]);
              if (pendingOnly && checked) return null;
              return (
                <li key={key} className={`rounded-xl border p-3 sm:p-4 ${checked ? 'border-success/45 bg-success-soft/25' : 'border-border bg-inset/50'}`}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input type="checkbox" id={`milestone-${key}`} checked={checked} disabled={!ready}
                      onChange={() => toggle(key)} className="size-4 shrink-0 accent-brand" />
                    <span className="min-w-0 flex-1 text-sm font-semibold leading-5">{step.label}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{step.hours}</span>
                  </label>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pl-7 text-sm">
                    <a href={step.docUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 font-medium text-brand underline underline-offset-4">
                      {step.docLabel} <ExternalLink aria-hidden="true" className="size-3.5" /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {step.practiceHref && step.practiceLabel && (
                      <Link href={step.practiceHref} className="inline-flex min-h-9 items-center gap-1 font-medium text-brand underline underline-offset-4">
                        {step.practiceLabel} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          {pendingOnly && done === track.milestones.length && (
            <p className="mt-3 flex items-center gap-2 rounded-xl border border-success/45 bg-success-soft/40 px-3 py-3 text-sm text-success">
              <Check aria-hidden="true" className="size-4 shrink-0" /> All milestones are complete. Try the capstone next.
            </p>
          )}
          <div className="mt-5 rounded-xl border border-border bg-inset/60 p-4">
            <h3 className="text-sm font-semibold">Portfolio capstone</h3>
            <p className="mt-1 text-sm leading-6 text-subtle">{track.capstone}</p>
          </div>
        </section>

        <section aria-labelledby="roadmap-progress-controls" className={panel}>
          <h2 id="roadmap-progress-controls" className="text-lg font-semibold">Manage progress</h2>
          <p className="mt-1 text-sm leading-6 text-subtle">Download a backup to use on another device. Importing combines completed milestones without removing any.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton key={track.id + ':' + done} className={button} disabled={!ready} value={progressSummary} label='Copy track summary' />
            <button type="button" className={button} disabled={!ready} onClick={exportProgress}>
              <Download aria-hidden="true" className="size-4 text-brand" /> Export backup
            </button>
            <button type="button" className={button} disabled={!ready} onClick={() => fileInput.current?.click()}>
              <Upload aria-hidden="true" className="size-4 text-brand" /> Import backup
            </button>
            <button type="button" className={button} disabled={!ready || !totalDone} aria-expanded={confirmation} onClick={() => setConfirmation((state) => !state)}>Reset progress</button>
            <input type="file" accept="application/json,.json" className="hidden" ref={fileInput} onChange={(event) => void importProgress(event)} aria-label="Roadmap backup file" />
          </div>
          {confirmation && (
            <div className="mt-3 rounded-xl border border-danger/45 bg-danger-soft/40 p-3">
              <p className="text-sm text-foreground">Clear all completed milestones on this device? Download a backup first if you want to keep them.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className={button} onClick={() => setConfirmation(false)}>Cancel</button>
                <button type="button" className={button} onClick={() => { setConfirmation(false); persist({}, 'All roadmap progress cleared.'); }}>Clear all progress</button>
              </div>
            </div>
          )}
          <p role="status" className={`text-sm ${notice ? 'mt-3' : ''} ${notice?.error ? 'text-danger' : 'text-success'}`}>{notice?.text}</p>
        </section>
      </div>
    </Container>
  );
}
