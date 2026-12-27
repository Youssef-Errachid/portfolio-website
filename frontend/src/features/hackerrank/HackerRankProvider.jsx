import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for HackerRank data loaded once from /hackerrank-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const HackerRankContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the HackerRank API.
 */
export function HackerRankProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;
    
    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/hackerrank-data.json', { 
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch (err) {
        // Fallback: import manual JSON directly (data is already shaped at build time)
        try {
          const manual = await import('../../data/hackerrank.manual.json');
          const { shapeHackerRankData } = await import('./utils');
          const data = shapeHackerRankData({ manual: manual.default, api: null });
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
    <HackerRankContext.Provider value={state}>
      {children}
    </HackerRankContext.Provider>
  );
}

/**
 * Thin hook to read the shared HackerRank data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useHackerRank() {
  const context = useContext(HackerRankContext);
  if (!context) {
    throw new Error('useHackerRank must be used within a HackerRankProvider');
  }
  return context;
}