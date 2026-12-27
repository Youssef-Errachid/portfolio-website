import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for Stack Overflow data loaded once from /stackoverflow-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const StackOverflowContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the Stack Exchange API.
 */
export function StackOverflowProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;

    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/stackoverflow-data.json', {
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch {
        // Fallback: import manual JSON directly (data is already shaped at build time)
        try {
          const manual = await import('../../data/stackoverflow.manual.json');
          const { shapeStackOverflowData } = await import('./utils');
          const data = shapeStackOverflowData({ manual: manual.default, api: null });
          if (alive) setState({ data, loading: false, error: null });
        } catch (err) {
          if (alive) setState({ data: null, loading: false, error: err.message });
        }
      }
    };

    loadSnapshot();
    return () => { alive = false; };
  }, []);

  return (
    <StackOverflowContext.Provider value={state}>
      {children}
    </StackOverflowContext.Provider>
  );
}

/**
 * Thin hook to read the shared Stack Overflow data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useStackOverflow() {
  const context = useContext(StackOverflowContext);
  if (!context) {
    throw new Error('useStackOverflow must be used within a StackOverflowProvider');
  }
  return context;
}