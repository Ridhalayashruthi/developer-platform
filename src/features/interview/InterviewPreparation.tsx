'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Sparkles,
  Plus,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Share2,
  ChevronDown,
  RotateCcw,
  Shuffle,
  Eye,
  EyeOff,
  Loader2,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react';
import {
  QUESTIONS,
  TOPICS,
  DIFFICULTIES,
  type QuestionItem,
} from './questions';

const STORAGE_KEY = 'devtoolkit_interview_mastered_v1';
const IS_DEV = process.env.NODE_ENV === 'development';
const VALID_TOPICS = TOPICS.filter(
  (t): t is QuestionItem['topic'] => t !== 'All'
);

export default function InterviewPreparation() {
  const [questions, setQuestions] = useState<QuestionItem[]>(QUESTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);

  // Live AI topic search state
  const [isSearchingAi, setIsSearchingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiStatusBanner, setAiStatusBanner] = useState<string | null>(null);
  const [aiMatchedIds, setAiMatchedIds] = useState<string[]>([]);

  // Dev-only local question generator drawer
  const [showGenerator, setShowGenerator] = useState(false);
  const [devTopic, setDevTopic] = useState<QuestionItem['topic']>('React');
  const [devDifficulty, setDevDifficulty] =
    useState<QuestionItem['difficulty']>('Intermediate');
  const [devQuestion, setDevQuestion] = useState('');
  const [devAnswer, setDevAnswer] = useState('');
  const [devFollowUp, setDevFollowUp] = useState('');
  const [devCode, setDevCode] = useState('');

  const hasInitializedFromUrl = useRef(false);

  // 1. Hydrate mastered progress from localStorage (deferred via queueMicrotask for React 19 ESLint)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, boolean>;
        queueMicrotask(() => {
          setMasteredIds(parsed);
        });
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Persist mastered progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage access errors
    }
  }, [masteredIds]);

  const handleAiTopicSearch = async (overrideQuery?: string) => {
    const queryToSearch = (overrideQuery ?? searchQuery).trim();
    if (!queryToSearch || isSearchingAi) return;

    setIsSearchingAi(true);
    setAiError(null);
    setAiStatusBanner(null);

    try {
      const response = await fetch('/api/interview-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryToSearch }),
      });

      const data = await response.json();

      if (!response.ok || !Array.isArray(data.questions)) {
        throw new Error(data.error || 'Could not generate questions right now.');
      }

      const incoming: QuestionItem[] = data.questions.map(
        (item: Partial<QuestionItem>, idx: number) => {
          const rawTopic = String(item.topic ?? '');
          const resolvedTopic: QuestionItem['topic'] = VALID_TOPICS.includes(
            rawTopic as QuestionItem['topic']
          )
            ? (rawTopic as QuestionItem['topic'])
            : 'System Design';

          const rawDiff = String(item.difficulty ?? '');
          const resolvedDifficulty: QuestionItem['difficulty'] =
            rawDiff === 'Beginner' ||
            rawDiff === 'Intermediate' ||
            rawDiff === 'Senior'
              ? rawDiff
              : 'Intermediate';

          return {
            id: item.id || `ai-${Date.now()}-${idx}`,
            topic: resolvedTopic,
            difficulty: resolvedDifficulty,
            question:
              item.question || `${queryToSearch} Interview Question #${idx + 1}`,
            answer:
              item.answer || 'Detailed explanation generated for this topic.',
            followUp:
              item.followUp ||
              'How would you handle edge cases and scaling in production?',
            code: item.code || undefined,
            relatedTool: item.relatedTool || undefined,
          };
        }
      );

      setQuestions((prev) => {
        const existingTitles = new Set(
          prev.map((q) => q.question.trim().toLowerCase())
        );
        const fresh = incoming.filter(
          (q) => !existingTitles.has(q.question.trim().toLowerCase())
        );
        return [...fresh, ...prev];
      });

      setSelectedTopic('All');
      setSelectedDifficulty('All');
      setAiMatchedIds(incoming.map((q) => q.id));
      setExpandedIds((prev) => {
        const next = { ...prev };
        if (incoming[0]) {
          next[incoming[0].id] = true;
        }
        return next;
      });

      setAiStatusBanner(
        `Generated ${incoming.length} interview Q&As for "${queryToSearch}"`
      );
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Failed to generate interview questions.'
      );
    } finally {
      setIsSearchingAi(false);
    }
  };

  // 2. Hydrate ?q=...&d=... from URL on initial client load
  useEffect(() => {
    if (typeof window === 'undefined' || hasInitializedFromUrl.current) return;
    hasInitializedFromUrl.current = true;

    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q')?.trim() || '';
    const initialDifficulty = params.get('d')?.trim() || 'All';

    queueMicrotask(() => {
      if (
        initialDifficulty &&
        ['All', 'Beginner', 'Intermediate', 'Senior'].includes(initialDifficulty)
      ) {
        setSelectedDifficulty(initialDifficulty);
      }

      if (initialQuery) {
        setSearchQuery(initialQuery);
        const localHits = QUESTIONS.filter((item) =>
          `${item.topic} ${item.question} ${item.answer} ${item.followUp}`
            .toLowerCase()
            .includes(initialQuery.toLowerCase())
        );
        if (localHits.length < 3) {
          void handleAiTopicSearch(initialQuery);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 3. Keep URL query params in sync when searchQuery or selectedDifficulty changes
  useEffect(() => {
    if (typeof window === 'undefined' || !hasInitializedFromUrl.current) return;

    const url = new URL(window.location.href);
    const trimmed = searchQuery.trim();

    if (trimmed) {
      url.searchParams.set('q', trimmed);
    } else {
      url.searchParams.delete('q');
    }

    if (selectedDifficulty && selectedDifficulty !== 'All') {
      url.searchParams.set('d', selectedDifficulty);
    } else {
      url.searchParams.delete('d');
    }

    window.history.replaceState({}, '', url.toString());
  }, [searchQuery, selectedDifficulty]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      const matchesTopic =
        selectedTopic === 'All' || item.topic === selectedTopic;
      const matchesDifficulty =
        selectedDifficulty === 'All' || item.difficulty === selectedDifficulty;

      if (!matchesTopic || !matchesDifficulty) return false;
      if (!q) return true;

      if (aiMatchedIds.includes(item.id)) return true;

      const haystack =
        `${item.topic} ${item.difficulty} ${item.question} ${item.answer} ${item.followUp} ${item.code ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [questions, searchQuery, selectedTopic, selectedDifficulty, aiMatchedIds]);

  const masteredCount = useMemo(
    () => questions.filter((q) => masteredIds[q.id]).length,
    [questions, masteredIds]
  );

  const readinessPercent =
    questions.length > 0
      ? Math.round((masteredCount / questions.length) * 100)
      : 0;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMastered = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMasteredIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShareUrl(true);
      setTimeout(() => setCopiedShareUrl(false), 2000);
    } catch {
      window.prompt('Copy this shareable interview link:', window.location.href);
    }
  };

  const handleShuffle = () => {
    setQuestions((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('All');
    setSelectedDifficulty('All');
    setAiMatchedIds([]);
    setAiStatusBanner(null);
    setAiError(null);
  };

  const handleAddDevQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devQuestion.trim() || !devAnswer.trim()) return;

    const newItem: QuestionItem = {
      id: `dev-${Date.now()}`,
      topic: devTopic,
      difficulty: devDifficulty,
      question: devQuestion.trim(),
      answer: devAnswer.trim(),
      followUp:
        devFollowUp.trim() ||
        'What trade-offs and edge cases should you watch out for?',
      code: devCode.trim() || undefined,
    };

    setQuestions((prev) => [newItem, ...prev]);
    setExpandedIds((prev) => ({ ...prev, [newItem.id]: true }));
    setDevQuestion('');
    setDevAnswer('');
    setDevFollowUp('');
    setDevCode('');
    setShowGenerator(false);
  };

  const difficultyBadgeClass = (level: QuestionItem['difficulty']) => {
    switch (level) {
      case 'Beginner':
        return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
      case 'Intermediate':
        return 'border-amber-500/30 bg-amber-500/10 text-amber-300';
      case 'Senior':
        return 'border-rose-500/30 bg-rose-500/10 text-rose-300';
    }
  };

  return (
    <div className='min-h-screen bg-slate-950 text-slate-100'>
      <div className='mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8'>
        {/* Header & Readiness Progress */}
        <div className='mb-8 flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <div className='mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300'>
              <BookOpen className='h-3.5 w-3.5' />
              <span>Technical Interview Studio</span>
            </div>
            <h1 className='text-2xl font-bold tracking-tight text-white sm:text-3xl'>
              Developer Interview Preparation
            </h1>
            <p className='mt-1.5 max-w-2xl text-sm text-slate-400'>
              Practice {questions.length} curated Q&amp;As across React,
              TypeScript, System Design, and DSA—or search any stack to
              generate custom interview questions on demand.
            </p>
          </div>

          <div className='min-w-[220px] rounded-xl border border-slate-800 bg-slate-950/80 p-4'>
            <div className='flex items-center justify-between text-xs'>
              <span className='font-medium text-slate-400'>
                Readiness Progress
              </span>
              <span className='font-semibold text-indigo-400'>
                {masteredCount}/{questions.length} ({readinessPercent}%)
              </span>
            </div>
            <div className='mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800'>
              <div
                className='h-full rounded-full bg-linear-to-r from-indigo-500 to-emerald-400 transition-all duration-300'
                style={{ width: `${readinessPercent}%` }}
              />
            </div>
            <p className='mt-2 text-[11px] text-slate-500'>
              Saved automatically in your browser
            </p>
          </div>
        </div>

        {/* Search Bar + AI Topic Generator */}
        <div className='mb-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-4'>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleAiTopicSearch();
            }}
            className='flex flex-col gap-3 sm:flex-row'
          >
            <div className='relative flex-1'>
              <Search className='pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400' />
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!e.target.value.trim()) {
                    setAiMatchedIds([]);
                    setAiStatusBanner(null);
                  }
                }}
                placeholder='Search topics (e.g., Next.js Server Actions, GraphQL, Redis caching)...'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none'
              />
            </div>

            <button
              type='submit'
              disabled={!searchQuery.trim() || isSearchingAi}
              className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50'
            >
              {isSearchingAi ? (
                <>
                  <Loader2 className='h-4 w-4 animate-spin' />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className='h-4 w-4' />
                  <span>Ask AI for Topic</span>
                </>
              )}
            </button>
          </form>

          {aiStatusBanner && (
            <div className='mt-3 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300'>
              <span>{aiStatusBanner}</span>
              <button
                type='button'
                onClick={handleResetFilters}
                className='font-medium underline hover:text-emerald-200'
              >
                Clear search
              </button>
            </div>
          )}

          {aiError && (
            <div className='mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300'>
              {aiError}
            </div>
          )}
        </div>

        {/* Filters & Action Controls */}
        <div className='mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
          {/* Topic Pills */}
          <div className='flex flex-wrap items-center gap-1.5'>
            {TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type='button'
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {/* Difficulty + Utility Toolbar */}
          <div className='flex flex-wrap items-center gap-2'>
            <select
              aria-label='Filter by difficulty'
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className='rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-indigo-500 focus:outline-none'
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff === 'All' ? 'All Levels' : diff}
                </option>
              ))}
            </select>

            <button
              type='button'
              onClick={() => setSelfTestMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                selfTestMode
                  ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-300'
                  : 'border-slate-700/80 bg-slate-900 text-slate-300 hover:text-white'
              }`}
              title='Collapse all answers for active recall practice'
            >
              {selfTestMode ? (
                <EyeOff className='h-3.5 w-3.5' />
              ) : (
                <Eye className='h-3.5 w-3.5' />
              )}
              <span>Self-Test</span>
            </button>

            <button
              type='button'
              onClick={handleShuffle}
              className='inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:text-white'
              title='Shuffle question deck'
            >
              <Shuffle className='h-3.5 w-3.5' />
              <span>Shuffle</span>
            </button>

            <button
              type='button'
              onClick={handleCopyShareLink}
              className='inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-indigo-500/60 hover:text-white'
              title='Copy direct link to this topic & filter'
            >
              {copiedShareUrl ? (
                <>
                  <Check className='h-3.5 w-3.5 text-emerald-400' />
                  <span className='text-emerald-300'>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className='h-3.5 w-3.5 text-indigo-400' />
                  <span>{searchQuery.trim() ? 'Share Topic' : 'Share Page'}</span>
                </>
              )}
            </button>

            {IS_DEV && (
              <button
                type='button'
                onClick={() => setShowGenerator((prev) => !prev)}
                className='inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20'
              >
                <Plus className='h-3.5 w-3.5' />
                <span className='hidden md:inline'>Add</span>
              </button>
            )}
          </div>
        </div>

        {/* Dev-Only Question Drawer */}
        {IS_DEV && showGenerator && (
          <form
            onSubmit={handleAddDevQuestion}
            className='mb-6 space-y-3 rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5'
          >
            <div className='flex items-center justify-between'>
              <h2 className='text-sm font-semibold text-emerald-300'>
                Dev Local Question Builder (Hidden in Production)
              </h2>
              <button
                type='button'
                onClick={() => setShowGenerator(false)}
                className='text-xs text-slate-400 hover:text-white'
              >
                Close
              </button>
            </div>
            <div className='grid gap-3 sm:grid-cols-2'>
              <select
                value={devTopic}
                onChange={(e) =>
                  setDevTopic(e.target.value as QuestionItem['topic'])
                }
                className='rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white'
              >
                {VALID_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <select
                value={devDifficulty}
                onChange={(e) =>
                  setDevDifficulty(e.target.value as QuestionItem['difficulty'])
                }
                className='rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white'
              >
                <option value='Beginner'>Beginner</option>
                <option value='Intermediate'>Intermediate</option>
                <option value='Senior'>Senior</option>
              </select>
            </div>
            <input
              type='text'
              required
              value={devQuestion}
              onChange={(e) => setDevQuestion(e.target.value)}
              placeholder='Question prompt...'
              className='w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white'
            />
            <textarea
              required
              rows={3}
              value={devAnswer}
              onChange={(e) => setDevAnswer(e.target.value)}
              placeholder='Detailed answer...'
              className='w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white'
            />
            <input
              type='text'
              value={devFollowUp}
              onChange={(e) => setDevFollowUp(e.target.value)}
              placeholder='Interviewer follow-up question...'
              className='w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white'
            />
            <textarea
              rows={2}
              value={devCode}
              onChange={(e) => setDevCode(e.target.value)}
              placeholder='Optional code snippet...'
              className='w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white'
            />
            <div className='flex justify-end'>
              <button
                type='submit'
                className='rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-500'
              >
                Add to Session Deck
              </button>
            </div>
          </form>
        )}

        {/* Question Cards List */}
        {filteredQuestions.length === 0 ? (
          <div className='rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center'>
            <p className='text-sm text-slate-300'>
              No local questions matched{' '}
              <span className='font-semibold text-white'>
                &ldquo;{searchQuery}&rdquo;
              </span>
              .
            </p>
            <div className='mt-4 flex flex-wrap items-center justify-center gap-3'>
              {searchQuery.trim() && (
                <button
                  type='button'
                  onClick={() => void handleAiTopicSearch()}
                  disabled={isSearchingAi}
                  className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50'
                >
                  <Sparkles className='h-3.5 w-3.5' />
                  <span>Generate AI Q&amp;As for &ldquo;{searchQuery}&rdquo;</span>
                </button>
              )}
              <button
                type='button'
                onClick={handleResetFilters}
                className='inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white'
              >
                <RotateCcw className='h-3.5 w-3.5' />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        ) : (
          <div className='space-y-3.5'>
            {filteredQuestions.map((item) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              const isMastered = Boolean(masteredIds[item.id]);
              const isAiGenerated = aiMatchedIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isMastered
                      ? 'border-emerald-500/30 bg-slate-900/50'
                      : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                  }`}
                >
                  {/* Card Header */}
                  <div
                    role='button'
                    tabIndex={0}
                    onClick={() => toggleExpand(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(item.id);
                      }
                    }}
                    className='flex cursor-pointer items-start justify-between gap-4 p-5'
                  >
                    <div className='flex items-start gap-3.5'>
                      <button
                        type='button'
                        onClick={(e) => toggleMastered(item.id, e)}
                        className='mt-0.5 text-slate-400 transition hover:text-emerald-400'
                        title={
                          isMastered ? 'Mark as unmastered' : 'Mark as mastered'
                        }
                      >
                        {isMastered ? (
                          <CheckCircle2 className='h-5 w-5 text-emerald-400' />
                        ) : (
                          <Circle className='h-5 w-5' />
                        )}
                      </button>

                      <div>
                        <div className='mb-2 flex flex-wrap items-center gap-2'>
                          <span className='rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300'>
                            {item.topic}
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${difficultyBadgeClass(
                              item.difficulty
                            )}`}
                          >
                            {item.difficulty}
                          </span>
                          {isAiGenerated && (
                            <span className='inline-flex items-center gap-1 rounded-md border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[11px] font-medium text-purple-300'>
                              <Sparkles className='h-2.5 w-2.5' />
                              AI Generated
                            </span>
                          )}
                        </div>
                        <h3 className='text-base font-semibold leading-snug text-white'>
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </div>

                  {/* Expanded Answer Body */}
                  {isExpanded && (
                    <div className='border-t border-slate-800/80 bg-slate-950/60 px-5 pt-4 pb-5'>
                      {selfTestMode ? (
                        <div className='flex items-center justify-between rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-xs text-indigo-200'>
                          <span>
                            Self-Test Mode is active—answer aloud first, then
                            reveal!
                          </span>
                          <button
                            type='button'
                            onClick={() => setSelfTestMode(false)}
                            className='rounded-lg bg-indigo-600 px-3 py-1 font-medium text-white hover:bg-indigo-500'
                          >
                            Reveal Answer
                          </button>
                        </div>
                      ) : (
                        <div className='space-y-4'>
                          <p className='text-sm leading-relaxed text-slate-300'>
                            {item.answer}
                          </p>

                          {item.code && (
                            <div className='relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950'>
                              <div className='flex items-center justify-between border-b border-slate-800/80 px-3.5 py-2 text-[11px] text-slate-400'>
                                <span>Example Snippet</span>
                                <button
                                  type='button'
                                  onClick={() =>
                                    void handleCopyCode(item.id, item.code!)
                                  }
                                  className='inline-flex items-center gap-1 text-slate-300 hover:text-white'
                                >
                                  {copiedId === item.id ? (
                                    <>
                                      <Check className='h-3.5 w-3.5 text-emerald-400' />
                                      <span className='text-emerald-300'>
                                        Copied
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className='h-3.5 w-3.5' />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className='overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200'>
                                <code>{item.code}</code>
                              </pre>
                            </div>
                          )}

                          <div className='rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5'>
                            <p className='text-xs font-semibold text-amber-300'>
                              Interviewer Follow-Up
                            </p>
                            <p className='mt-1 text-xs leading-relaxed text-slate-300'>
                              {item.followUp}
                            </p>
                          </div>

                          {item.relatedTool && (
                            <div className='flex items-center justify-end'>
                              <Link
                                href={item.relatedTool.href}
                                className='inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white'
                              >
                                <span>Try {item.relatedTool.label}</span>
                                <ArrowUpRight className='h-3.5 w-3.5' />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}