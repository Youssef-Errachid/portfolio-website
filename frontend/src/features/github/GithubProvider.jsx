import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for GitHub data loaded once from /github-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
const GithubContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Wrap your app with <GithubProvider> in main.jsx or App.jsx.
 */
export function GithubProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;
    fetch('/github-data.json', { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error('No snapshot');
        return res.json();
      })
      .then((data) => alive && setState({ data, loading: false, error: null }))
      .catch((err) => alive && setState({ data: null, loading: false, error: err.message }));
    return () => { alive = false; };
  }, []);

  return (
    <GithubContext.Provider value={state}>
      {children}
    </GithubContext.Provider>
  );
}

/**
 * Thin hook to read the shared GitHub data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useGithub() {
  const context = useContext(GithubContext);
  if (!context) {
    throw new Error('useGithub must be used within a GithubProvider');
  }
  return context;
}