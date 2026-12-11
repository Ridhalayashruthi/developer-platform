export type InlineAnswer = {
  id: string;
  topic: 'React' | 'JavaScript';
  question: string;
  answer: string;
  example: string;
  mistake: string;
  aliases: readonly string[];
};

// Original examples for this site. Add new entries here without changing the cards or the search API.
export const INLINE_ANSWERS: readonly InlineAnswer[] = [
  {
    "id": "react-memo-hooks",
    "topic": "React",
    "question": "When should you use useMemo, useCallback, or React.memo?",
    "answer": "useMemo caches a calculation result. useCallback keeps a function reference stable. React.memo may skip rendering a component when its props are unchanged. Use these when they address measurable work or when stable identity matters to a consumer; the code must work without the cache.",
    "example": "const visible = useMemo(() => filterProducts(products, query), [products, query]);\nconst select = useCallback((id) => setSelectedId(id), []);\nreturn <MemoizedProductList items={visible} onSelect={select} />;",
    "mistake": "Memoizing the callback does not help if the list still receives a fresh items array on every render.",
    "aliases": [
      "useMemo",
      "useCallback",
      "React.memo",
      "memoization",
      "referential equality",
      "product catalog",
      "React hooks"
    ]
  },
  {
    "id": "react-effect-cleanup",
    "topic": "React",
    "question": "When does a React effect clean up?",
    "answer": "An effect synchronizes a component with something outside React, such as a subscription. After a commit that changes its dependencies, React cleans up the previous effect before setting up the next one. Cleanup also runs on unmount. Development Strict Mode can run an extra setup-and-cleanup cycle.",
    "example": "useEffect(() => {\n  window.addEventListener('online', onOnline);\n  return () => window.removeEventListener('online', onOnline);\n}, [onOnline]);",
    "mistake": "Do not use an effect to store a value that can be calculated directly during render.",
    "aliases": [
      "useEffect",
      "effects",
      "cleanup",
      "dependency array",
      "Strict Mode",
      "subscriptions",
      "React hooks"
    ]
  },
  {
    "id": "react-state-updater",
    "topic": "React",
    "question": "Why use a functional React state updater?",
    "answer": "A render sees a snapshot of state. If the next value depends on the previous value, pass a function so React can apply each queued update to the latest value in the queue.",
    "example": "function incrementTwice() {\n  setCount((count) => count + 1);\n  setCount((count) => count + 1);\n}",
    "mistake": "Calling setCount(count + 1) twice in the same handler typically queues the same replacement twice, not two increments.",
    "aliases": [
      "useState",
      "state batching",
      "batched updates",
      "functional update",
      "React hooks"
    ]
  },
  {
    "id": "react-inputs",
    "topic": "React",
    "question": "What is the difference between controlled and uncontrolled inputs?",
    "answer": "With a controlled input, React state supplies the current value and onChange updates it. With an uncontrolled input, the DOM owns the current value; use defaultValue to initialize it and read it when needed.",
    "example": "const [name, setName] = useState('');\nreturn <input value={name} onChange={(event) => setName(event.target.value)} />;",
    "mistake": "Don't start a controlled text input with undefined and later pass a string. Initialize it to an empty string when needed.",
    "aliases": [
      "controlled components",
      "uncontrolled components",
      "controlled vs uncontrolled",
      "forms",
      "input"
    ]
  },
  {
    "id": "react-keys",
    "topic": "React",
    "question": "Why do list items need stable keys?",
    "answer": "React uses a key to match an item with the same sibling across renders. Use an ID from the data so item state stays attached to the correct row when items move, are inserted, or are deleted.",
    "example": "{products.map((product) => (\n  <ProductRow key={product.id} product={product} />\n))}",
    "mistake": "An array index can pair a row's local state with the wrong item when a list is reordered.",
    "aliases": [
      "list rendering",
      "list keys",
      "index as key",
      "reconciliation"
    ]
  },
  {
    "id": "react-abort-fetch",
    "topic": "React",
    "question": "How do you prevent old network results from replacing new ones?",
    "answer": "Cancel the previous request when the dependency changes or the component unmounts. If a request cannot be canceled, use an identity check so only the current request can publish a result.",
    "example": "useEffect(() => {\n  const controller = new AbortController();\n  loadProducts(query, controller.signal).then((products) => {\n    if (!controller.signal.aborted) setProducts(products);\n  }).catch((error) => {\n    if (!controller.signal.aborted) setError(error);\n  });\n  return () => controller.abort();\n}, [query]);",
    "mistake": "Without cleanup, a slow response for an older search may overwrite the latest result.",
    "aliases": [
      "fetch",
      "AbortController",
      "race condition",
      "cancel request",
      "data fetching",
      "async effect"
    ]
  },
  {
    "id": "react-reducer",
    "topic": "React",
    "question": "How do you choose between useState and useReducer?",
    "answer": "Use useState for independent values with straightforward updates. A reducer helps when several values change together or actions need to express distinct transitions. Keep the reducer pure.",
    "example": "function reducer(state, action) {\n  if (action.type === 'submit') return { ...state, status: 'submitting' };\n  if (action.type === 'fail') return { ...state, status: 'error' };\n  return state;\n}",
    "mistake": "Don't make network requests or mutate existing state inside the reducer.",
    "aliases": [
      "useState vs useReducer",
      "useReducer",
      "reducer",
      "state management",
      "React hooks"
    ]
  },
  {
    "id": "react-custom-hook",
    "topic": "React",
    "question": "What does a custom hook share between components?",
    "answer": "A custom hook shares stateful logic, not a single state instance. Each call has its own state unless the hook reads a shared store or context. Name it with use and call hooks at the top level.",
    "example": "function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return [on, () => setOn((value) => !value)];\n}",
    "mistake": "Using the same hook in two components does not automatically synchronize their values.",
    "aliases": [
      "custom hooks",
      "reuse hooks",
      "rules of hooks",
      "React hooks"
    ]
  },
  {
    "id": "js-closures",
    "topic": "JavaScript",
    "question": "What is a closure in JavaScript?",
    "answer": "A function can read variables from the lexical scope where it was created, even after the outer function returns. This lets each instance of a function retain access to its own surrounding state.",
    "example": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2",
    "mistake": "A closure retains access to the variable, not a frozen copy of its value.",
    "aliases": [
      "closure",
      "closures",
      "lexical scope",
      "private variable"
    ]
  },
  {
    "id": "js-event-loop",
    "topic": "JavaScript",
    "question": "Why do Promise callbacks run before setTimeout(..., 0)?",
    "answer": "Synchronous code runs first. When the browser completes the current task, it drains queued microtasks before it can run the timer callback as a later task.",
    "example": "console.log('start');\nsetTimeout(() => console.log('timer'), 0);\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('end');\n// start, end, promise, timer",
    "mistake": "A delay of zero schedules a callback; it doesn't make it run immediately.",
    "aliases": [
      "event loop",
      "microtask",
      "macrotask",
      "promise vs setTimeout",
      "execution order",
      "microtasks"
    ]
  },
  {
    "id": "js-debounce-throttle",
    "topic": "JavaScript",
    "question": "When should you use debounce versus throttle?",
    "answer": "Debounce waits for a pause before running, which suits search input. Throttle limits how often work runs during a continuing stream, which suits scroll updates.",
    "example": "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}",
    "mistake": "If you create a new debounced function for every event, each closure has a different timer and cannot cancel the previous one.",
    "aliases": [
      "debounce",
      "debouncing",
      "throttle",
      "throttling",
      "search input"
    ]
  },
  {
    "id": "js-event-delegation",
    "topic": "JavaScript",
    "question": "How does event delegation work?",
    "answer": "Attach one handler to a stable ancestor. For events that bubble, inspect the original target to determine which child triggered the event. This also handles children added later.",
    "example": "list.addEventListener('click', (event) => {\n  if (!(event.target instanceof Element)) return;\n  const button = event.target.closest('button[data-id]');\n  if (button && list.contains(button)) select(button.dataset.id);\n});",
    "mistake": "The event target may be an icon inside the button. A direct tag check can miss valid clicks.",
    "aliases": [
      "event delegation",
      "event bubbling",
      "event target",
      "event propagation",
      "currentTarget"
    ]
  },
  {
    "id": "js-promise-all",
    "topic": "JavaScript",
    "question": "When would you choose Promise.allSettled over Promise.all?",
    "answer": "Use Promise.all when you need every operation to succeed. It rejects as soon as an input rejects. Use allSettled when independent requests can fail and you still need each result.",
    "example": "const results = await Promise.allSettled([getProfile(), getRecommendations()]);\nconst values = results.flatMap((r) => r.status === 'fulfilled' ? [r.value] : []);",
    "mistake": "Promise.all rejecting does not cancel the other requests that are already running.",
    "aliases": [
      "Promise.all",
      "Promise.allSettled",
      "parallel promises",
      "async await"
    ]
  },
  {
    "id": "js-hoisting",
    "topic": "JavaScript",
    "question": "How does hoisting differ for var, let, and const?",
    "answer": "A var binding is initialized to undefined before its declaration executes. let and const bindings exist in their block but cannot be read before initialization. Accessing them during that period throws a ReferenceError.",
    "example": "console.log(total); // undefined\nvar total = 2;\nconsole.log(limit); // ReferenceError\nconst limit = 5;",
    "mistake": "Saying let and const are 'not hoisted' hides the distinction between creating a binding and initializing it.",
    "aliases": [
      "hoisting",
      "temporal dead zone",
      "TDZ",
      "var let const",
      "block scope"
    ]
  },
  {
    "id": "js-currying",
    "topic": "JavaScript",
    "question": "What is currying and how is it different from partial application?",
    "answer": "Currying transforms a function of multiple arguments into a sequence of one-argument calls. Partial application fixes some arguments and returns a function for the rest, without requiring one parameter at a time.",
    "example": "const add = (a) => (b) => a + b;\nconst addFive = add(5);\naddFive(3); // 8",
    "mistake": "Treating every closure or function with preset arguments as currying loses the distinction.",
    "aliases": [
      "currying",
      "partial application",
      "higher-order functions"
    ]
  },
  {
    "id": "js-immutability",
    "topic": "JavaScript",
    "question": "Does spreading an object create a deep clone?",
    "answer": "No. Spread copies the outer own enumerable fields into a new object. Any nested objects that were not explicitly copied still have the same references.",
    "example": "const oldUser = { preferences: { theme: 'light' } };\nconst updated = { ...oldUser, preferences: { ...oldUser.preferences, theme: 'dark' } };",
    "mistake": "Changing copy.preferences.theme after only spreading oldUser would mutate the original nested object too.",
    "aliases": [
      "shallow copy",
      "deep copy",
      "spread operator",
      "immutability",
      "structuredClone"
    ]
  }
];

function normalize(value: string) {
  return value.toLowerCase()
    .replace(/\breact\.js\b/g, 'react')
    .replace(/\bjs\b/g, 'javascript')
    .replace(/\bclosures\b/g, 'closure')
    .replace(/\b(?:hooks|microtasks|macrotasks|effects)\b/g, (word) => word.slice(0, -1))
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const generic = new Set('react javascript what how should i is are the a for of explain practice interview technical frontend questions question answers answer examples basics fundamentals beginner senior intermediate please and or'.split(' '));
const searchable = INLINE_ANSWERS.map((item) => ({ item, aliases: item.aliases.map(normalize) }));

export function findInlineAnswers(query: string): readonly InlineAnswer[] {
  const normalized = normalize(query);
  if (!normalized) return [];
  const padded = ' ' + normalized + ' ';
  const ranked = searchable.flatMap(({ item, aliases }) => {
    const matches = new Set(aliases.filter((alias) => padded.includes(' ' + alias + ' ')));
    if (!matches.size) return [];
    const specificity = Math.max(...[...matches].map((alias) => alias.split(' ').length));
    return [{ item, score: specificity * 4 + matches.size }];
  }).sort((a, b) => b.score - a.score);
  if (ranked.length) return ranked.map(({ item }) => item);
  const words = normalized.split(' ');
  if (!words.every((word) => generic.has(word))) return [];
  return INLINE_ANSWERS.filter(({ topic }) => words.includes(topic.toLowerCase()));
}
