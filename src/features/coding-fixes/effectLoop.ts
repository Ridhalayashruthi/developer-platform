export const EFFECT_GUIDE_PATH = '/coding-fixes/react-useeffect-infinite-loop';

export const EXAMPLES = [
  { id: 'loop', label: 'Loops', change: '[visible]' },
  { id: 'stale', label: 'Stale results', change: '[]' },
  { id: 'deps', label: 'Correct dependencies', change: '[items, query]' },
  { id: 'derive', label: 'No Effect', change: 'Filter during render' },
] as const;

export type Example = (typeof EXAMPLES)[number];
const TITLES = ['React basics', 'CSS grid', 'React hooks', 'TypeScript types'];
const MAX_COMMITS = 5;

export function exampleCode(example: Example) {
  const body = example.id === 'derive'
    ? '  const visible = items.filter((item) => matches(item, query));'
    : `  const [visible, setVisible] = useState([]);

  useEffect(() => {
    setVisible(items.filter((item) => matches(item, query)));
  }, ${example.change});`;

  return `${example.id === 'derive' ? '' : "import { useEffect, useState } from 'react';\n\n"}function matches(item, query) {
  return item.toLowerCase().includes(query.trim().toLowerCase());
}

export default function CourseList({ items, query }) {
${body}

  return (
    <ul>
      {visible.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}`;
}

export function runExample(example: Example, search: string) {
  const matches = (value: string) => TITLES.filter((item) => item.toLowerCase().includes(value.trim().toLowerCase()));
  const events: string[] = [];
  let query = '';
  let visible: string[] = [];
  let previous: unknown[] | undefined;
  let effectRuns = 0;

  function commit(phase: 'Mount' | 'Search change') {
    for (let step = 0; step < MAX_COMMITS; step++) {
      if (example.id === 'derive') {
        visible = matches(query);
        events.push(phase + ': render filters the items directly.');
        return true;
      }
      const dependencies = example.id === 'loop' ? [visible] : example.id === 'deps' ? [TITLES, query] : [];
      const runs = previous === undefined || dependencies.some((value, index) => !Object.is(value, previous?.[index]));
      previous = dependencies;
      if (!runs) {
        events.push(phase + ': dependencies unchanged; no Effect runs.');
        return true;
      }
      effectRuns++;
      events.push(phase + ': Effect calls setVisible with a new array, scheduling another render.');
      visible = matches(query);
    }
    return false;
  }

  const mounted = commit('Mount');
  let stopped = !mounted;
  if (mounted && search !== '') {
    query = search;
    stopped = !commit('Search change');
  }
  const stale = mounted && example.id === 'stale' && matches(search).length !== visible.length;
  return { events, effectRuns, visible, expected: matches(search), stopped, stale };
}
