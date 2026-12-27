import { useRef, useState } from 'react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { uploadImage } from '../services/adminApi';
import { resolveMediaUrl } from '../../../utils/media';
import { getByPath } from '../utils/content';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/**
 * In-place editable image. In edit mode an overlay button opens a file picker,
 * uploads through the authenticated API, and updates the draft path. The
 * uploaded URL only becomes public after the admin clicks Save Changes.
 */
export default function EditableImage({
  path,
  src,
  alt = '',
  className = '',
  onError,
  ...rest
}) {
  const { content, isEditing, updateContent } = usePortfolioContent();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const pathValue = path ? getByPath(content, path) : src;
  const currentSrc = typeof pathValue === 'string' ? pathValue : '';
  const resolvedSrc = resolveMediaUrl(currentSrc);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError('Use a JPEG, PNG, WebP or GIF image.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image is too large (maximum 5MB).');
      return;
    }
    setUploadError('');
    setUploading(true);
    try {
      const media = await uploadImage(file);
      if (path) updateContent(path, media.url);
    } catch (err) {
      setUploadError(err?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <img
        {...rest}
        src={resolvedSrc}
        alt={alt}
        className={className || undefined}
        onError={onError}
      />
      {isEditing && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="admin-file-input-hidden"
            onChange={handleFile}
            tabIndex={-1}
            aria-hidden="true"
          />
          <button
            type="button"
            className="admin-image-edit-btn"
            disabled={uploading}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              inputRef.current?.click();
            }}
            title={`Change image${alt ? `: ${alt}` : ''}`}
          >
            <i className={`fas ${uploading ? 'fa-spinner fa-spin' : 'fa-camera'}`} aria-hidden="true" />
            <span>{uploading ? 'Uploading…' : 'Change image'}</span>
          </button>
          {uploadError && (
            <span className="admin-image-error" role="alert">{uploadError}</span>
          )}
        </>
      )}
    </>
  );
}
