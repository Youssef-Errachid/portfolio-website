import { usePortfolioEditor } from '../hooks/usePortfolioEditor';

export default function EditModeIndicator() {
  const { isEditMode, isPreview, hasUnsavedChanges, dirtyCount } =
    usePortfolioEditor();

  if (!isEditMode) return null;

  let label = 'Edit Mode';
  if (isPreview) label = 'Preview mode';
  else if (hasUnsavedChanges) label = `Edit Mode · ${dirtyCount} unsaved`;

  return (
    <div
      className={`edit-mode-indicator${isPreview ? ' edit-mode-indicator--preview' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="edit-mode-indicator__dot" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
