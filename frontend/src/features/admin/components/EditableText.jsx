import { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { getByPath } from '../utils/content';

/**
 * Read the editable text from the DOM without relying on innerText, which
 * reflects CSS text-transform (e.g. uppercase headings would be saved upper
 * case). Line breaks from <br>, pasted newlines and block elements created by
 * Enter inside contentEditable are reconstructed from the DOM.
 */
const BLOCK_TAGS = new Set([
  'DIV', 'P', 'LI', 'BLOCKQUOTE', 'PRE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
]);

function readEditableText(root) {
  let out = '';
  const walk = (node) => {
    if (node.nodeType === 3) {
      out += node.nodeValue || '';
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.tagName === 'BR') {
      out += '\n';
      return;
    }
    const isBlock = BLOCK_TAGS.has(node.tagName);
    if (isBlock && out !== '' && !out.endsWith('\n')) out += '\n';
    if (isBlock && node.childNodes.length === 0) {
      out += '\n';
      return;
    }
    for (const child of node.childNodes) walk(child);
  };
  for (const child of root.childNodes) walk(child);
  return out;
}

/**
 * In-place editable text. Renders plain text publicly and a controlled
 * contentEditable surface only while Edit Mode is active (never preview).
 * Plain-text paste only; single-line fields commit/blur on Enter, Escape cancels.
 */
const EditableText = forwardRef(function EditableText({
  path,
  value,
  onChange,
  as: Tag = 'span',
  className = '',
  multiline = false,
  placeholder = 'Edit text',
  children,
  ...rest
}, forwardedRef) {
  const { content, isEditing, updateContent } = usePortfolioContent();
  const internalRef = useRef(null);
  const setRef = useCallback((node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }, [forwardedRef]);

  const hasPath = path !== undefined && path !== null;
  const sourceValue = hasPath ? getByPath(content, path) : value;
  const text = sourceValue == null ? '' : String(sourceValue);

  // Set DOM text only when not focused so typing never jumps the caret.
  useLayoutEffect(() => {
    const el = internalRef.current;
    if (!el || !isEditing) return;
    if (document.activeElement !== el && readEditableText(el) !== text) {
      el.innerText = text;
    }
  }, [isEditing, text]);

  if (!isEditing) {
    return (
      <Tag ref={setRef} className={className || undefined} {...rest}>
        {text !== '' ? text : (children ?? '')}
      </Tag>
    );
  }

  const emit = (nextRaw) => {
    const next = multiline
      ? nextRaw.replace(/\r\n/g, '\n')
      : nextRaw.replace(/\r?\n/g, ' ');
    if (hasPath) updateContent(path, next);
    else if (onChange) onChange(next);
  };

  const handleInput = (event) => {
    emit(readEditableText(event.currentTarget));
  };

  const handleBlur = (event) => {
    const el = event.currentTarget;
    const raw = readEditableText(el);
    if (raw === '' && el.childNodes.length > 0) {
      el.textContent = '';
    }
    if (!multiline) {
      const single = raw.replace(/\r?\n/g, ' ').trim();
      if (single !== raw) el.innerText = single;
      if (single !== text) emit(single);
    } else if (raw !== text) {
      emit(raw);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      event.currentTarget.blur();
      return;
    }
    if (event.key === 'Enter' && !multiline) {
      event.preventDefault();
      event.currentTarget.blur();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    let pasted = event.clipboardData?.getData('text/plain') ?? '';
    if (!multiline) pasted = pasted.replace(/\s+/g, ' ');
    const el = event.currentTarget;
    const inserted = typeof document.execCommand === 'function'
      && document.execCommand('insertText', false, pasted);
    if (!inserted) {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const node = document.createTextNode(pasted);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
    emit(readEditableText(el));
  };

  const classes = [
    className,
    'admin-editable-text',
    multiline ? 'admin-editable-text--multiline' : '',
  ].filter(Boolean).join(' ');

  return (
    <Tag
      {...rest}
      ref={setRef}
      className={classes}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={multiline}
      aria-label={rest['aria-label'] || (typeof path === 'string' ? `Edit ${path}` : 'Edit text')}
      data-placeholder={placeholder}
      spellCheck={false}
      onInput={handleInput}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onClick={(event) => event.stopPropagation()}
    >
      {null}
    </Tag>
  );
});

export default EditableText;
