import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { getByPath } from '../utils/content';

function hasControlCharacters(value) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 31 || code === 127) return true;
  }
  return false;
}

function validateHref(raw) {
  const value = raw.trim();
  if (!value) return { error: 'URL cannot be empty.' };
  if (hasControlCharacters(value)) return { error: 'URL contains invalid characters.' };
  if (/^(javascript|data|vbscript|file):/i.test(value)) {
    return { error: 'This URL scheme is not allowed.' };
  }
  const allowed = value.startsWith('#')
    || (value.startsWith('/') && !value.startsWith('//'))
    || /^https?:\/\//i.test(value)
    || /^mailto:/i.test(value)
    || /^tel:/i.test(value);
  if (!allowed) {
    return { error: 'Use an http(s) URL, mailto:, tel:, #anchor, or /relative path.' };
  }
  return { value };
}

/**
 * Link bound to a content path. Public mode behaves like a normal <a>.
 * Edit mode blocks navigation and opens a small URL editor; a subtle chain
 * button is shown next to the link so nested editable labels stay clickable.
 */
export default function EditableLink({
  path,
  href,
  children,
  className = '',
  showEditButton = true,
  onClick: userOnClick,
  ...rest
}) {
  const { content, isEditing, updateContent } = usePortfolioContent();
  const hasPath = path !== undefined && path !== null;
  const raw = hasPath ? getByPath(content, path) : href;
  const currentHref = typeof raw === 'string' ? raw : '';
  const [open, setOpen] = useState(false);
  const [draftHref, setDraftHref] = useState(currentHref);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select?.();
    });
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  const openEditor = (event) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    setDraftHref(currentHref);
    setError('');
    setOpen(true);
  };

  const closeEditor = () => {
    setOpen(false);
    setError('');
    openerRef.current?.focus?.();
  };

  const handleClick = (event) => {
    if (isEditing) {
      event.preventDefault();
      event.stopPropagation();
      // Links with inline editable labels have their own URL button.
      // Icon-only / fixed-label links open the URL editor on click instead.
      if (!showEditButton) openEditor(event);
      return;
    }
    userOnClick?.(event);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = validateHref(draftHref);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (!hasPath) {
      setError('This link is not editable.');
      return;
    }
    updateContent(path, result.value);
    setOpen(false);
    setError('');
  };

  return (
    <>
      <a
        {...rest}
        href={currentHref || '#'}
        className={`${className}${isEditing ? ' admin-editable-link' : ''}`.trim() || undefined}
        onClick={handleClick}
      >
        {children}
      </a>

      {isEditing && showEditButton && (
        <button
          ref={openerRef}
          type="button"
          className="admin-link-edit-btn"
          onClick={openEditor}
          title="Edit link URL"
          aria-label={`Edit link URL for ${typeof path === 'string' ? path : 'link'}`}
        >
          <i className="fas fa-link" aria-hidden="true" />
        </button>
      )}

      {open && createPortal(
        <div
          className="admin-link-editor-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEditor();
          }}
        >
          <form
            className="admin-link-editor"
            role="dialog"
            aria-modal="true"
            aria-label="Edit link URL"
            onSubmit={handleSubmit}
            onClick={(event) => event.stopPropagation()}
          >
            <h3 className="admin-link-editor__title">Edit link URL</h3>
            <label className="admin-field">
              <span className="admin-field__label">Destination</span>
              <input
                ref={inputRef}
                type="text"
                className="admin-input"
                value={draftHref}
                onChange={(event) => {
                  setDraftHref(event.target.value);
                  if (error) setError('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    event.preventDefault();
                    closeEditor();
                  }
                }}
                placeholder="https://… or #section"
                spellCheck={false}
                autoComplete="off"
              />
            </label>
            {error && <p className="admin-form-error" role="alert">{error}</p>}
            <div className="admin-form-actions">
              <button type="button" className="admin-btn admin-btn--ghost" onClick={closeEditor}>
                Cancel
              </button>
              <button type="submit" className="admin-btn admin-btn--primary">
                Apply link
              </button>
            </div>
          </form>
        </div>,
        document.body
      )}
    </>
  );
}
