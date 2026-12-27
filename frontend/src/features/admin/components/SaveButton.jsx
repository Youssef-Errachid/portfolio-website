import { usePortfolioEditor } from '../hooks/usePortfolioEditor';

export default function SaveButton() {
  const { isEditMode, hasUnsavedChanges, saving, dirtyCount, saveChanges } =
    usePortfolioEditor();
  const disabled = !isEditMode || !hasUnsavedChanges || saving;

  return (
    <button
      type="button"
      className="admin-btn admin-btn--primary admin-save-btn"
      onClick={saveChanges}
      disabled={disabled}
      title={
        !isEditMode
          ? 'Turn on Edit Mode first'
          : hasUnsavedChanges
            ? 'Save all content and project changes permanently'
            : 'No unsaved changes'
      }
    >
      <i
        className={`fas ${saving ? 'fa-spinner fa-spin' : 'fa-floppy-disk'}`}
        aria-hidden="true"
      />
      <span>{saving ? 'Saving…' : 'Save Changes'}</span>
      {isEditMode && dirtyCount > 0 && (
        <span className="admin-dirty-pill" aria-label={`${dirtyCount} unsaved changes`}>
          {dirtyCount}
        </span>
      )}
    </button>
  );
}
