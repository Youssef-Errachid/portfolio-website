import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { fetchPublicContent, getFallbackContent } from '../services/contentApi';

export const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const fallback = useMemo(() => getFallbackContent(), []);
  const [state, setState] = useState({
    ...fallback,
    loading: true,
    source: 'fallback',
    error: null,
  });

  const loadPublicContent = useCallback(async (signal) => {
    try {
      const data = await fetchPublicContent(signal);
      setState({
        ...data,
        loading: false,
        source: 'api',
        error: null,
      });
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setState((prev) => ({
        ...prev,
        loading: false,
        source: 'fallback',
        error: err?.message || 'Unable to load saved content',
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPublicContent(controller.signal);
    return () => controller.abort();
  }, [loadPublicContent]);

  // After a verified admin save, publish the new server snapshot immediately
  // without waiting for a refetch.
  const applyPublished = useCallback((content, projects, version, updatedAt) => {
    const publishedProjects = (Array.isArray(projects) ? projects : [])
      .filter((project) => project.published !== false);
    setState({
      content,
      projects: publishedProjects,
      version: version ?? null,
      updatedAt: updatedAt ?? null,
      loading: false,
      source: 'api',
      error: null,
    });
  }, []);

  const reloadPublished = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true }));
    return loadPublicContent();
  }, [loadPublicContent]);

  const value = useMemo(() => ({
    ...state,
    isFallback: state.source === 'fallback',
    reloadPublished,
    applyPublished,
  }), [state, reloadPublished, applyPublished]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
