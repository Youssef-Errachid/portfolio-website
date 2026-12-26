import { useAdminAuth } from '../hooks/useAdminAuth';
import { usePortfolioEditor } from '../hooks/usePortfolioEditor';
import SaveButton from './SaveButton';

export default function AdminToolbar() {
  const { user, logout } = useAdminAuth();
  const {
    isEditMode,
    previewMode,
    hasUnsavedChanges,
    saving,
    loadingEdit,
    saveMessage,
    actionError,
    enableEditMode,
    disableEditMode,
    cancelChanges,
    togglePreview,
  } = usePortfolioEditor();

  if (!user) return null;

  const handleLogout = () => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Discard them and log out?');
      if (!confirmed) return;
    }
    logout();
  };

  const statusMessage = actionError
    ? { type: 'error', text: actionError }
    : saveMessage;

  return (
    <div className="admin-toolbar-wrap">
      {statusMessage && (
        <div
          className={`admin-toolbar-message admin-toolbar-message--${statusMessage.type || 'info'}`}
          role={statusMessage.type === 'error' ? 'alert' : 'status'}
        >
          {statusMessage.text}
        </div>
      )}

      <div className="admin-toolbar" role="toolbar" aria-label="Admin editing toolbar">
        <span className="admin-toolbar__admin" title={`Logged in as ${user.username}`}>
          <i className="fas fa-user-shield" aria-hidden="true" />
          <span className="admin-toolbar__admin-name">
            {user.displayName || user.username}
          </span>
        </span>

        <span className="admin-toolbar__divider" aria-hidden="true" />

        <button
          type="button"
          className={`admin-btn admin-btn--toggle${isEditMode ? ' is-on' : ''}`}
          onClick={isEditMode ? disableEditMode : enableEditMode}
          disabled={loadingEdit || saving}
          aria-pressed={isEditMode}
        >
          <i
            className={`fas ${loadingEdit ? 'fa-spinner fa-spin' : 'fa-pen-to-square'}`}
            aria-hidden="true"
          />
          <span>
            {loadingEdit
              ? 'Loading…'
              : isEditMode
                ? 'Edit Mode: ON'
                : 'Edit Mode: OFF'}
          </span>
        </button>

        <button
          type="button"
          className={`admin-btn admin-btn--ghost${previewMode ? ' is-on' : ''}`}
          onClick={togglePreview}
          disabled={!isEditMode || loadingEdit}
          aria-pressed={previewMode}
          title="Preview your draft as visitors will see it"
        >
          <i className={`fas ${previewMode ? 'fa-pen' : 'fa-eye'}`} aria-hidden="true" />
          <span>{previewMode ? 'Exit Preview' : 'Preview'}</span>
        </button>

        <SaveButton />

        <button
          type="button"
          className="admin-btn admin-btn--ghost"
          onClick={cancelChanges}
          disabled={!isEditMode || !hasUnsavedChanges || saving}
          title="Discard unsaved draft changes"
        >
          <i className="fas fa-rotate-left" aria-hidden="true" />
          <span>Cancel Changes</span>
        </button>

        <span className="admin-toolbar__divider" aria-hidden="true" />

        <button
          type="button"
          className="admin-btn admin-btn--ghost"
          onClick={handleLogout}
          title="Log out of admin"
        >
          <i className="fas fa-right-from-bracket" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
