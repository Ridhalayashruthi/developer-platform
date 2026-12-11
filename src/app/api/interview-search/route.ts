import { NextRequest, NextResponse } from 'next/server';
import { DIFFICULTIES, QUESTIONS } from '@/features/interview/questions';
import { findRelatedThreads, MAX_COMMUNITY_PAGE } from '@/features/interview/relatedThreads';

export const maxDuration = 10;

type Difficulty = (typeof DIFFICULTIES)[number];
type PracticeRequest = { query: string; difficulty: Difficulty; page: number };

const MAX_BODY_BYTES = 4096;
const MAX_QUERY_LENGTH = 320;

const offensiveRequest = /\b(?:reverse shell|shellcode|credential stuffing|password spraying|deploy malware|ransomware payload|(?:write|build|generate|develop|reproduce|run|give me|show me|provide|create)\s+(?:an?\s+|the\s+)?(?:exploit|(?:sql injection|xss|rce)\s+payload|malware|ransomware)|bypass\s+(?:authentication|auth|waf|edr|antivirus)|privilege escalation\s+exploit)\b/i;
const securityTopic = /\b(?:security|authentication|authorization|csrf|xss|injection|exploit|vulnerability|malware|intrusion|cryptography|penetration testing)\b/i;

async function readRequest(req: NextRequest): Promise<unknown> {
  if (Number(req.headers.get('content-length')) > MAX_BODY_BYTES) throw new RangeError();
  if (!req.body) throw new SyntaxError();
  const reader = req.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        void reader.cancel().catch(() => undefined);
        throw new RangeError();
      }
      text += decoder.decode(part.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally { reader.releaseLock(); }
}
function parseRequest(value: unknown): PracticeRequest | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const { query, difficulty = 'All', page = 1 } = value as Record<string, unknown>;
  if (typeof query !== 'string' || query.length > MAX_QUERY_LENGTH) return null;
  const cleanQuery = query.trim().replace(/\s+/g, ' ');
  if (cleanQuery.length < 2 || !/\p{L}/u.test(cleanQuery)) return null;
  if (!(DIFFICULTIES as readonly unknown[]).includes(difficulty)) return null;
  if (typeof page !== 'number' || !Number.isInteger(page) || page < 1 || page > MAX_COMMUNITY_PAGE) return null;
  return { query: cleanQuery, difficulty: difficulty as Difficulty, page };
}

const ignored = new Set('a about adapt an and as ask at based be beginner by can coding compare could describe developer engineering engineer explain first for frontend give help how i in intermediate into interview interviewer is it job junior me mid mock my of on or overview please practical practice prepare prompt question questions role scenario scenarios senior software technology test the to use using vs want what when where which who why with would year years'.split(' '));
function terms(value: string) {
  return value.toLowerCase()
    .replace(/\bk8s\b/g, ' kubernetes ')
    .replace(/\bci\s*\/\s*cd\b/g, ' ci cd ')
    .replace(/\bnext\.js\b/g, ' nextjs ')
    .replace(/\bnode\.js\b/g, ' nodejs ')
    .replace(/\breact\.js\b/g, ' react ')
    .replace(/\bjs\b/g, ' javascript ')
    .replace(/\bts\b/g, ' typescript ')
    .replace(/\b(hooks|effects|closures)\b/g, (word) => word.slice(0, -1))
    .match(/[\p{L}\p{N}][\p{L}\p{N}+#]*/gu) ?? [];
}
function curatedMatches({ query, difficulty }: PracticeRequest) {
  const wanted = [...new Set(terms(query).filter((term) => term.length >= 2 && !ignored.has(term) && !/^\d+$/.test(term)))];
  if (!wanted.length) return [];
  const catalogScenario = wanted.includes('catalog') && wanted.some((term) => ['product', 'search', 'filter', 'filters', 'facets'].includes(term));
  let level = difficulty;
  if (level === 'All') {
    if (/\b(senior|staff|principal|lead)\b/i.test(query)) level = 'Senior';
    else if (/\b(beginner|junior)\b/i.test(query)) level = 'Beginner';
    else if (/\b(intermediate|mid[ -]level)\b/i.test(query)) level = 'Intermediate';
  }
  return QUESTIONS.flatMap((item) => {
    if (level !== 'All' && item.difficulty !== level) return [];
    if (catalogScenario && item.id.startsWith('catalog-')) return [{ item, score: 100 }];
    const title = new Set(terms(item.question));
    const detail = new Set(terms([item.answer, item.followUp, item.code].join(' ')));
    const topic = new Set(terms(item.topic));
    let score = 0;
    let matched = 0;
    let strong = 0;
    for (const term of wanted) {
      const weight = title.has(term) ? 8 : topic.has(term) ? 5 : detail.has(term) ? 2 : 0;
      if (weight) { score += weight; matched++; }
      if (weight >= 5) strong++;
    }
    if (!score || (matched < Math.ceil(wanted.length * 0.6) && !(strong > 0 && matched >= 2))) return [];
    return [{ item, score }];
  }).sort((a, b) => b.score - a.score).map(({ item }) =>
    item.relatedTool?.href === '/tools/base64'
      ? { ...item, relatedTool: { ...item.relatedTool, href: '/tools/base64-encoder' } } : item);
}

const references = [
  { match: /\b(?:useeffect|effects?|react hooks?)\b/i, source: 'React', title: 'Synchronizing with Effects', href: 'https://react.dev/learn/synchronizing-with-effects' },
  { match: /\b(?:useeffect|effects?|react hooks?)\b/i, source: 'React', title: 'useEffect reference and troubleshooting', href: 'https://react.dev/reference/react/useEffect' },
  { match: /\bclosures?\b/i, source: 'MDN', title: 'JavaScript closures', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures' },
  { match: /\b(?:async|await|promises?)\b/i, source: 'MDN', title: 'Using promises', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises' },
  { match: /\b(?:catalog|combobox|aria|accessible filters?)\b/i, source: 'W3C', title: 'Accessible combobox pattern', href: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/' },
  { match: /\bgenerics?\b/i, source: 'TypeScript', title: 'TypeScript generics', href: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
];

function json(payload: unknown, status = 200) {
  return NextResponse.json(payload, { status, headers: { 'Cache-Control': 'no-store' } });
}
export async function POST(req: NextRequest) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return json({ error: 'Submit the practice request from DevToolkit Hub.' }, 403);
  }
  if (req.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    return json({ error: 'Send the practice request as JSON.' }, 415);
  }
  let body: unknown;
  try { body = await readRequest(req); }
  catch (error) {
    return error instanceof RangeError
      ? json({ error: 'The practice request is too large.' }, 413)
      : json({ error: 'Enter a valid practice request.' }, 400);
  }
  const request = parseRequest(body);
  if (!request) return json({ error: 'Enter a topic (2–320 characters), a valid level, and a valid results page.' }, 400);
  if (offensiveRequest.test(request.query)) return json({ error: 'Try a defensive security topic, such as preventing a vulnerability.' }, 400);

  const questions = request.page === 1 ? curatedMatches(request) : [];
  const community = securityTopic.test(request.query)
    ? { threads: [], hasMore: false, unavailable: false }
    : await findRelatedThreads(request.query, request.page, req.signal);
  return json({ questions, community, references: request.page === 1 ? references.filter(({ match }) => match.test(request.query)).map(({ source, title, href }) => ({ source, title, href })) : [] });
}
