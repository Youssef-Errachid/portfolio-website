import { useMemo } from 'react';
import { useContent } from './useContent';
import { usePortfolioEditor } from './usePortfolioEditor';

/**
 * Single rendering hook for every portfolio section.
 *
 *  - normal public mode: published content from the API (or bundled fallback)
 *  - edit mode: live draft (including unpublished projects so they can be managed)
 *  - preview mode: draft content with only published projects, no edit outlines
 */
export function usePortfolioContent() {
  const published = useContent();
  const editor = usePortfolioEditor();

  return useMemo(() => {
    const activeDraft = editor.isEditMode && editor.draft ? editor.draft : null;
    const content = activeDraft ? activeDraft.content : published.content;
    let projects = activeDraft ? activeDraft.projects : published.projects;
    if (activeDraft && editor.isPreview) {
      projects = projects.filter((project) => project.published !== false);
    }
    return {
      content,
      projects,
      filters: Array.isArray(content.projectFilters) ? content.projectFilters : [],
      source: published.source,
      contentLoading: published.loading,
      contentError: published.error,
      isEditing: editor.isEditing,
      isPreview: editor.isPreview,
      isEditMode: editor.isEditMode,
      hasUnsavedChanges: editor.hasUnsavedChanges,
      dirtyCount: editor.dirtyCount,
      updateContent: editor.updateContent,
      updateProject: editor.updateProject,
      addProject: editor.addProject,
      deleteProject: editor.deleteProject,
      moveProject: editor.moveProject,
    };
  }, [published, editor]);
}
