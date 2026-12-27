import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { useContent } from '../hooks/useContent';
import { fetchAdminContent, savePortfolio as savePortfolioRequest } from '../services/adminApi';
import { normalizeProjects } from '../services/contentApi';
import {
  cloneJson,
  countDiff,
  setByPath,
} from '../utils/content';

export const AdminEditorContext = createContext(null);

const PROJECT_DIFF_FIELDS = [
  'title', 'cat', 'img', 'alt', 'github', 'demo', 'desc', 'overview',
  'tech', 'features', 'challenges', 'screenshots', 'featured', 'published',
];

function reindexProjects(projects) {
  return projects.map((project, index) => ({ ...project, order: index }));
}

function countProjectChanges(baseProjects, draftProjects) {
  const baseMap = new Map(baseProjects.map((p) => [p.id, p]));
  const draftMap = new Map(draftProjects.map((p) => [p.id, p]));
  let count = 0;

  for (const [id, draftProject] of draftMap.entries()) {
    const baseProject = baseMap.get(id);
    if (!baseProject) {
      count += 1;
      continue;
    }
    for (const field of PROJECT_DIFF_FIELDS) {
      if (countDiff(baseProject[field], draftProject[field]) > 0) count += 1;
    }
  }
  for (const id of baseMap.keys()) {
    if (!draftMap.has(id)) count += 1;
  }

  const baseOrder = baseProjects
    .map((p) => p.id)
    .filter((id) => draftMap.has(id))
    .join('|');
  const draftOrder = draftProjects
    .map((p) => p.id)
    .filter((id) => baseMap.has(id))
    .join('|');
  if (baseOrder !== draftOrder) count += 1;

  return count;
}

function sameProjectOrder(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return a.every((project, index) => project.id === b[index].id);
}

export function AdminEditorProvider({ children }) {
  const { user, logout } = useAdminAuth();
  const { applyPublished } = useContent();

  const [isEditMode, setIsEditMode] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [base, setBase] = useState(null);
  const [draft, setDraft] = useState(null);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  // Reset everything when the admin logs out or the session expires.
  useEffect(() => {
    if (!user) {
      setIsEditMode(false);
      setPreviewMode(false);
      setBase(null);
      setDraft(null);
      setLoadingEdit(false);
      setSaving(false);
      setSaveMessage(null);
      setActionError(null);
      setLastSavedAt(null);
    }
  }, [user]);

  // Auto-clear non-error status messages.
  useEffect(() => {
    if (!saveMessage || saveMessage.type === 'error') return undefined;
    const id = window.setTimeout(() => setSaveMessage(null), 4000);
    return () => window.clearTimeout(id);
  }, [saveMessage]);

  const dirtyCount = useMemo(() => {
    if (!base || !draft) return 0;
    return countDiff(base.content, draft.content)
      + countProjectChanges(base.projects, draft.projects);
  }, [base, draft]);
  const hasUnsavedChanges = dirtyCount > 0;

  const isEditing = isEditMode && !previewMode && Boolean(draft);
  const isPreview = isEditMode && previewMode && Boolean(draft);

  // Reflect editing state on <html> for scoped CSS and animation safety.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('admin-editing', isEditing);
    root.classList.toggle('admin-preview', isPreview);
    root.classList.toggle('admin-authenticated', Boolean(user));
    return () => {
      root.classList.remove('admin-editing', 'admin-preview', 'admin-authenticated');
    };
  }, [isEditing, isPreview, user]);

  // Warn before tab close / reload while a draft has unsaved changes.
  useEffect(() => {
    if (!isEditMode || !hasUnsavedChanges) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = '';
      return '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isEditMode, hasUnsavedChanges]);

  // In edit mode links should not navigate away while editing inline text.
  // Capture phase blocks the browser default; in-page scroll handlers still run.
  useEffect(() => {
    if (!isEditing) return undefined;
    const onClickCapture = (event) => {
      const anchor = event.target?.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.hasAttribute('data-admin-allow-nav')) return;
      event.preventDefault();
    };
    document.addEventListener('click', onClickCapture, true);
    return () => document.removeEventListener('click', onClickCapture, true);
  }, [isEditing]);

  const clearStatus = useCallback(() => {
    setSaveMessage(null);
    setActionError(null);
  }, []);

  const enableEditMode = useCallback(async () => {
    if (!user || loadingEdit) return;
    setLoadingEdit(true);
    setActionError(null);
    try {
      const data = await fetchAdminContent();
      const snapshot = {
        content: cloneJson(data.content),
        projects: cloneJson(normalizeProjects(data.projects)),
        version: data.version,
      };
      setBase(snapshot);
      setDraft(cloneJson(snapshot));
      setIsEditMode(true);
      setPreviewMode(false);
      setSaveMessage(null);
    } catch (err) {
      if (err?.status === 401) logout();
      setActionError(err?.message || 'Could not load editable content');
    } finally {
      setLoadingEdit(false);
    }
  }, [user, loadingEdit, logout]);

  const discardDraft = useCallback(() => {
    setDraft(base ? cloneJson(base) : null);
    setPreviewMode(false);
  }, [base]);

  const disableEditMode = useCallback(() => {
    if (saving) return;
    if (hasUnsavedChanges) {
      const confirmed = window.confirm(
        'You have unsaved changes. Turn off Edit Mode and discard them?'
      );
      if (!confirmed) return;
    }
    setIsEditMode(false);
    setPreviewMode(false);
    setBase(null);
    setDraft(null);
    setSaveMessage(null);
    setActionError(null);
  }, [saving, hasUnsavedChanges]);

  const cancelChanges = useCallback(() => {
    if (!draft || !base || saving) return;
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('Discard all unsaved changes?');
      if (!confirmed) return;
    }
    discardDraft();
    setActionError(null);
    setSaveMessage({ type: 'info', text: 'Unsaved changes discarded.' });
  }, [draft, base, saving, hasUnsavedChanges, discardDraft]);

  const togglePreview = useCallback(() => {
    if (!isEditMode || !draft) return;
    setPreviewMode((prev) => !prev);
  }, [isEditMode, draft]);

  const saveChanges = useCallback(async () => {
    if (!isEditMode || !draft || !base || saving) return;
    if (!hasUnsavedChanges) {
      setSaveMessage({ type: 'info', text: 'No changes to save.' });
      return;
    }
    setSaving(true);
    setActionError(null);
    setSaveMessage({ type: 'info', text: 'Saving changes…' });
    try {
      const saved = await savePortfolioRequest({
        content: draft.content,
        projects: draft.projects,
        version: base.version,
      });
      const savedProjects = normalizeProjects(saved.projects);
      const savedSnapshot = {
        content: cloneJson(saved.content),
        projects: cloneJson(savedProjects),
        version: saved.version,
      };
      setBase(savedSnapshot);
      setDraft(cloneJson(savedSnapshot));
      applyPublished(saved.content, savedProjects, saved.version, saved.updatedAt);
      setLastSavedAt(saved.updatedAt || new Date().toISOString());
      setSaveMessage({ type: 'success', text: 'All changes saved.' });
    } catch (err) {
      if (err?.status === 401) {
        logout();
      } else {
        const message = err?.status === 409
          ? err.message
          : `Save failed: ${err?.message || 'Unexpected error'}`;
        setSaveMessage({ type: 'error', text: message });
      }
    } finally {
      setSaving(false);
    }
  }, [isEditMode, draft, base, saving, hasUnsavedChanges, applyPublished, logout]);

  const updateContent = useCallback((path, value) => {
    clearStatus();
    setDraft((prev) => {
      if (!prev) return prev;
      return { ...prev, content: setByPath(prev.content, path, value) };
    });
  }, [clearStatus]);

  const updateProject = useCallback((id, patch) => {
    clearStatus();
    setDraft((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        projects: prev.projects.map((project) => (
          project.id === id ? { ...project, ...patch, id: project.id } : project
        )),
      };
    });
  }, [clearStatus]);

  const addProject = useCallback((project) => {
    clearStatus();
    setDraft((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        projects: [...prev.projects, { ...project, order: prev.projects.length }],
      };
    });
  }, [clearStatus]);

  const deleteProject = useCallback((id) => {
    clearStatus();
    setDraft((prev) => {
      if (!prev) return prev;
      if (!prev.projects.some((project) => project.id === id)) return prev;
      return {
        ...prev,
        projects: reindexProjects(prev.projects.filter((project) => project.id !== id)),
      };
    });
  }, [clearStatus]);

  const moveProject = useCallback((id, direction) => {
    clearStatus();
    setDraft((prev) => {
      if (!prev) return prev;
      const index = prev.projects.findIndex((project) => project.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= prev.projects.length) return prev;
      const next = prev.projects.slice();
      [next[index], next[target]] = [next[target], next[index]];
      return {
        ...prev,
        projects: reindexProjects(next),
      };
    });
  }, [clearStatus]);

  const value = useMemo(() => ({
    isEditMode,
    isPreview,
    isEditing,
    previewMode,
    draft,
    base,
    draftsMatch: base && draft ? sameProjectOrder(base.projects, draft.projects) : true,
    dirtyCount,
    hasUnsavedChanges,
    loadingEdit,
    saving,
    saveMessage,
    actionError,
    lastSavedAt,
    enableEditMode,
    disableEditMode,
    cancelChanges,
    togglePreview,
    saveChanges,
    updateContent,
    updateProject,
    addProject,
    deleteProject,
    moveProject,
  }), [
    isEditMode, isPreview, isEditing, previewMode, draft, base, dirtyCount,
    hasUnsavedChanges, loadingEdit, saving, saveMessage, actionError,
    lastSavedAt, enableEditMode, disableEditMode, cancelChanges, togglePreview,
    saveChanges, updateContent, updateProject, addProject, deleteProject,
    moveProject,
  ]);

  return (
    <AdminEditorContext.Provider value={value}>
      {children}
    </AdminEditorContext.Provider>
  );
}
