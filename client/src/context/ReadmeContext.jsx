import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { createEmptyState, createSampleState, normalizeState } from '../data/defaultState.js';
import { generateMarkdown } from '../lib/markdown/generate.js';

const STORAGE_KEY = 'readmegen:workspace:v1';
const ReadmeContext = createContext(null);

/** Immutable "set by path": setIn(state, 'project.name', 'X') */
function setIn(obj, path, value) {
  const [key, ...rest] = path.split('.');
  return { ...obj, [key]: rest.length ? setIn(obj[key] ?? {}, rest.join('.'), value) : value };
}

function reducer(state, action) {
  switch (action.type) {
    case 'set':
      return setIn(state, action.path, action.value);
    case 'replace':
      return normalizeState(action.state);
    case 'load':
      return normalizeState(action.partial);
    case 'reset':
      return createEmptyState();
    default:
      return state;
  }
}

function init() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeState(JSON.parse(saved));
  } catch {
    /* corrupted storage — fall back to the sample */
  }
  return createSampleState();
}

export function ReadmeProvider({ children }) {
  const [data, dispatch] = useReducer(reducer, undefined, init);

  // Autosave (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        /* storage full or blocked */
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [data]);

  const set = useCallback((path, value) => dispatch({ type: 'set', path, value }), []);
  const replace = useCallback((state) => dispatch({ type: 'replace', state }), []);
  const load = useCallback((partial) => dispatch({ type: 'load', partial }), []);
  const reset = useCallback(() => dispatch({ type: 'reset' }), []);

  const markdown = useMemo(() => generateMarkdown(data), [data]);

  const value = useMemo(() => ({ data, markdown, set, replace, load, reset }), [data, markdown, set, replace, load, reset]);

  return <ReadmeContext.Provider value={value}>{children}</ReadmeContext.Provider>;
}

export function useReadme() {
  const ctx = useContext(ReadmeContext);
  if (!ctx) throw new Error('useReadme must be used inside <ReadmeProvider>');
  return ctx;
}
