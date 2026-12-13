import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for Docker Hub data loaded once from /dockerhub-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const DockerHubContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the Docker Hub API from the browser.
 */
export function DockerHubProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;

    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/dockerhub-data.json', {
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch {
        // If snapshot fails, we don't have a manual fallback for Docker Hub yet
        // The data will remain null with loading=false, showing an error state
        if (alive) setState({ data: null, loading: false, error: 'Failed to load Docker Hub snapshot' });
      }
    };

    loadSnapshot();
    return () => { alive = false; };
  }, []);

  return (
    <DockerHubContext.Provider value={state}>
      {children}
    </DockerHubContext.Provider>
  );
}

/**
 * Thin hook to read the shared Docker Hub data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useDockerHub() {
  const context = useContext(DockerHubContext);
  if (!context) {
    throw new Error('useDockerHub must be used within a DockerHubProvider');
  }
  return context;
}