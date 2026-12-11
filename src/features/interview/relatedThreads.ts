export const MAX_COMMUNITY_PAGE = 5;

export type RelatedThread = {
  site: 'Stack Overflow' | 'Software Engineering';
  title: string;
  url: string;
  author: string;
  authorUrl: string;
  license: string;
};

const topics = [
  ['reactjs', /\breact(?:\.js)?\b/i],
  ['next.js', /\bnext(?:\.js|js)\b/i],
  ['typescript', /\b(?:typescript|ts)\b/i],
  ['javascript', /\b(?:javascript|js)\b/i],
  ['css', /\b(?:css|flexbox)\b/i],
  ['html', /\bhtml\b/i],
  ['node.js', /\bnode(?:\.js|js)\b/i],
  ['sql', /\bsql\b/i],
  ['python', /\bpython\b/i],
  ['java', /\bjava\b/i],
  ['c#', /\bc#(?!\w)/i],
  ['dotnet', /(?:^|\s)(?:\.net|dotnet)\b/i],
  ['docker', /\bdocker\b/i],
  ['accessibility', /\b(?:accessible|accessibility|a11y)\b/i],
] as const;

// Send only bounded, predefined topic keywords. Never send a visitor's full prompt.
const concepts = [
  ['useEffect', /\b(?:useeffect|effect(?:s)?|react hooks?)\b/i],
  ['memoization', /\b(?:memoization|usememo|usecallback)\b/i],
  ['closures', /\bclosures?\b/i],
  ['async', /\b(?:async|await|promises?)\b/i],
  ['debounce', /\b(?:debounce|debouncing|throttle)\b/i],
  ['aria', /\b(?:accessible|accessibility|a11y|aria)\b/i],
  ['filter', /\b(?:filters?|facets?|catalog)\b/i],
  ['grid', /\bgrid\b/i],
  ['flexbox', /\bflexbox\b/i],
  ['pagination', /\b(?:pagination|infinite scroll)\b/i],
  ['generics', /\bgenerics?\b/i],
  ['state management', /\b(?:state management|redux)\b/i],
  ['virtualization', /\b(?:virtualization|virtualized|windowing)\b/i],
  ['event loop', /\b(?:event loop|microtasks?|macrotasks?)\b/i],
  ['caching', /\b(?:cach(?:e|ing)|redis)\b/i],
  ['testing', /\b(?:testing|jest|cypress|playwright)\b/i],
  ['REST', /\b(?:rest api|restful|api design)\b/i],
] as const;

export function relatedSearch(query: string) {
  const tag = topics.find(([, pattern]) => pattern.test(query))?.[0];
  const concept = concepts.find(([keyword, pattern]) => pattern.test(query) && (keyword !== 'useEffect' || tag === 'reactjs' || /\buseEffect\b/i.test(query)))?.[0];
  return tag ? { tag, concept } : concept ? { tag: undefined, concept } : null;
}

const licenses = new Set(['CC BY-SA 2.5', 'CC BY-SA 3.0', 'CC BY-SA 4.0']);
type ThreadPage = { threads: RelatedThread[]; hasMore: boolean; unavailable: boolean };
const cache = new Map<string, { expires: number; result: ThreadPage }>();
const blockedUntil = new Map<string, number>();
const EMPTY: ThreadPage = { threads: [], hasMore: false, unavailable: false };
const UNAVAILABLE: ThreadPage = { ...EMPTY, unavailable: true };
const sites = {
  stackoverflow: { site: 'Stack Overflow', host: 'stackoverflow.com' },
  softwareengineering: { site: 'Software Engineering', host: 'softwareengineering.stackexchange.com' },
} as const;
function decodeText(value: string) {
  const entities: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
  return value.replace(/&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi, (entity, code: string) => {
    if (!code.startsWith('#')) return entities[code.toLowerCase()] ?? entity;
    const number = /^#x/i.test(code) ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1));
    return number > 0 && number <= 0x10ffff && !(number >= 0xd800 && number <= 0xdfff)
      ? String.fromCodePoint(number) : entity;
  }).trim();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object';
}

async function fetchPage(network: keyof typeof sites, filters: { tag?: string; concept?: string }, page: number, signal: AbortSignal): Promise<ThreadPage> {
  const key = JSON.stringify([network, filters.tag, filters.concept, page]);
  const now = Date.now();
  const saved = cache.get(key);
  if (saved && saved.expires > now) return saved.result;
  // One warm instance only; respect API quotas and documented backoff.
  if ((blockedUntil.get(network) ?? 0) > now) return UNAVAILABLE;
  blockedUntil.set(network, now + 1000);
  const params = new URLSearchParams({ site: network, accepted: 'true', closed: 'false', sort: 'relevance', order: 'desc', pagesize: '12', page: String(page) });
  if (filters.tag) params.set('tagged', filters.tag);
  if (filters.concept) params.set('q', filters.concept);
  try {
    const response = await fetch('https://api.stackexchange.com/2.3/search/advanced?' + params, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(5500)]), redirect: 'error', cache: 'no-store',
    });
    if (!response.ok) {
      if (response.status === 429 || response.status === 503) blockedUntil.set(network, Date.now() + 60_000);
      return UNAVAILABLE;
    }
    const data: unknown = await response.json();
    if (!isRecord(data) || !Array.isArray(data.items)) return UNAVAILABLE;
    if (typeof data.backoff === 'number' && Number.isFinite(data.backoff) && data.backoff > 0)
      blockedUntil.set(network, Date.now() + data.backoff * 1000);
    if (data.quota_remaining === 0) blockedUntil.set(network, Math.max(blockedUntil.get(network) ?? 0, Date.now() + 60 * 60_000));
    const threads: RelatedThread[] = [];
    const seen = new Set<number>();
    const { site, host } = sites[network];
    for (const item of data.items.slice(0, 12)) {
      if (!isRecord(item) || !isRecord(item.owner)) continue;
      const { question_id: id, accepted_answer_id: answer, title, content_license: license, owner } = item;
      const { user_id: authorId, display_name: author } = owner;
      if (typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0 || seen.has(id) ||
          typeof answer !== 'number' || !Number.isSafeInteger(answer) || answer <= 0 ||
          typeof title !== 'string' || title.length > 400 ||
          typeof author !== 'string' || author.length > 160 ||
          typeof authorId !== 'number' || !Number.isSafeInteger(authorId) || authorId <= 0 ||
          typeof license !== 'string' || !licenses.has(license)) continue;
      const displayTitle = decodeText(title);
      const displayAuthor = decodeText(author);
      if (!displayAuthor || !displayTitle || /\b(?:exploit|payload|malware|ransomware|intrusion|shellcode|credential stuffing)\b/i.test(displayTitle)) continue;
      seen.add(id);
      threads.push({ site, title: displayTitle, author: displayAuthor, license,
        url: 'https://' + host + '/questions/' + id + '#' + answer, authorUrl: 'https://' + host + '/users/' + authorId });
    }
    const result = { threads, hasMore: data.has_more === true && page < MAX_COMMUNITY_PAGE, unavailable: false };
    if (cache.size >= 120) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(key, { expires: Date.now() + 10 * 60_000, result });
    return result;
  } catch {
    return UNAVAILABLE;
  }
}

export async function findRelatedThreads(query: string, page: number, signal: AbortSignal): Promise<ThreadPage> {
  if (signal.aborted) return EMPTY;
  const filters = relatedSearch(query);
  const design = /\b(?:catalog|architecture|system design|design pattern|microservices|api design)\b/i.test(query);
  const designConcept = /\b(?:catalog|facets?)\b/i.test(query) ? 'product catalog' :
    /\bmicroservices\b/i.test(query) ? 'microservices' :
    /\bapi design\b/i.test(query) ? 'REST API design' :
    /\bdesign pattern\b/i.test(query) ? 'design pattern' : 'software architecture';
  const results = await Promise.all([
    filters ? fetchPage('stackoverflow', filters, page, signal) : EMPTY,
    design ? fetchPage('softwareengineering', { concept: designConcept }, page, signal) : EMPTY,
  ]);
  return {
    threads: results.flatMap((item) => item.threads),
    hasMore: results.some((item) => item.hasMore),
    unavailable: results.some((item) => item.unavailable),
  };
}
