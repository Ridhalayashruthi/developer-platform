export type RelatedThread = {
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
] as const;

export function relatedSearch(query: string) {
  const tag = topics.find(([, pattern]) => pattern.test(query))?.[0];
  const concept = concepts.find(([, pattern]) => pattern.test(query))?.[0];
  return tag ? { tag, concept } : concept ? { tag: undefined, concept } : null;
}

const licenses = new Set(['CC BY-SA 2.5', 'CC BY-SA 3.0', 'CC BY-SA 4.0']);
const cache = new Map<string, { expires: number; threads: RelatedThread[] }>();
let nextRequest = 0;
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

export async function findRelatedThreads(query: string, signal: AbortSignal): Promise<RelatedThread[]> {
  const filters = relatedSearch(query);
  if (!filters || signal.aborted) return [];
  const key = JSON.stringify(filters);
  const now = Date.now();
  const saved = cache.get(key);
  if (saved && saved.expires > now) return saved.threads;
  if (nextRequest > now) return [];
  nextRequest = now + 1_000;
  const params = new URLSearchParams({ site: 'stackoverflow', accepted: 'true', closed: 'false', sort: 'relevance', order: 'desc', pagesize: '8' });
  if (filters.tag) params.set('tagged', filters.tag);
  if (filters.concept) params.set('q', filters.concept);
  try {
    const res = await fetch('https://api.stackexchange.com/2.3/search/advanced?' + params, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
      redirect: 'error',
      cache: 'no-store',
    });
    if (!res.ok) {
      if (res.status === 429 || res.status === 503) nextRequest = Date.now() + 60_000;
      return [];
    }
    const data: unknown = await res.json();
    if (!isRecord(data)) return [];
    if (typeof data.backoff === 'number' && Number.isFinite(data.backoff) && data.backoff > 0)
      nextRequest = Math.max(nextRequest, Date.now() + data.backoff * 1000);
    if (data.quota_remaining === 0) nextRequest = Math.max(nextRequest, Date.now() + 60 * 60_000);
    if (!Array.isArray(data.items)) return [];
    const threads: RelatedThread[] = [];
    const seen = new Set<number>();
    for (const item of data.items.slice(0, 8)) {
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
      if (!displayAuthor || !displayTitle || /\b(?:exploit|payload|malware|ransomware|intrusion|shellcode)\b/i.test(displayTitle)) continue;
      seen.add(id);
      threads.push({ title: displayTitle, author: displayAuthor, license, url: 'https://stackoverflow.com/questions/' + id + '#' + answer, authorUrl: 'https://stackoverflow.com/users/' + authorId });
      if (threads.length === 4) break;
    }
    if (cache.size >= 80) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(key, { expires: Date.now() + 10 * 60_000, threads });
    return threads;
  } catch {
    return [];
  }
}
