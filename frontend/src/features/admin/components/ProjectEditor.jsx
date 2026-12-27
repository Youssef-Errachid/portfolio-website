import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { uploadImage } from '../services/adminApi';
import { resolveMediaUrl } from '../../../utils/media';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function splitTags(value) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitLines(value) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isImageReference(value) {
  return /^https?:\/\//i.test(value)
    || (value.startsWith('/') && !value.startsWith('//'));
}

function isWebUrl(value) {
  return /^https?:\/\//i.test(value);
}

/**
 * Project editor modal used in Edit Mode. Changes are applied to the local
 * draft (not persisted) until the admin uses Save Changes in the toolbar.
 * Supports add/edit/delete, main image + screenshot uploads, featured and
 * publication flags; order is changed from the project cards' move buttons.
 */
export default function ProjectEditor({
  project,
  isNew = false,
  filters = [],
  onSave,
  onDelete,
  onClose,
}) {
  const categories = filters.filter((filter) => filter.value !== 'all');
  const initialCategory = project.cat || categories[0]?.value || '';
  const [form, setForm] = useState(() => ({
    title: project.title ?? '',
    cat: initialCategory,
    desc: project.desc ?? '',
    overview: project.overview ?? '',
    tech: (project.tech ?? []).join(', '),
    features: (project.features ?? []).join('\n'),
    challenges: project.challenges ?? '',
    img: project.img ?? '',
    alt: project.alt ?? '',
    github: project.github ?? '',
    demo: project.demo ?? '',
    screenshots: (project.screenshots ?? []).join('\n'),
    featured: Boolean(project.featured),
    published: project.published !== false,
  }));
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const imgInputRef = useRef(null);
  const shotInputRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    titleRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleUpload = async (kind, file) => {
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
    setUploading(kind);
    try {
      const media = await uploadImage(file);
      if (kind === 'img') {
        setField('img', media.url);
      } else {
        setForm((prev) => ({
          ...prev,
          screenshots: prev.screenshots.trim()
            ? `${prev.screenshots.trim()}\n${media.url}`
            : media.url,
        }));
      }
    } catch (err) {
      setUploadError(err?.message || 'Upload failed.');
    } finally {
      setUploading(null);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required.';
    if (!form.cat) nextErrors.cat = 'Choose a category.';
    if (!form.desc.trim()) nextErrors.desc = 'Short description is required.';
    if (form.github.trim() && !isWebUrl(form.github.trim())) {
      nextErrors.github = 'Use a full http(s) URL.';
    }
    if (form.demo.trim() && !isWebUrl(form.demo.trim())) {
      nextErrors.demo = 'Use a full http(s) URL.';
    }
    if (form.img.trim() && !isImageReference(form.img.trim())) {
      nextErrors.img = 'Use an http(s) URL or a /path image.';
    }
    const shots = splitLines(form.screenshots);
    if (shots.some((shot) => !isImageReference(shot))) {
      nextErrors.screenshots = 'Each screenshot must be an http(s) URL or /path.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSave({
      ...project,
      id: project.id,
      title: form.title.trim(),
      cat: form.cat,
      desc: form.desc.trim(),
      overview: form.overview.trim(),
      tech: splitTags(form.tech),
      features: splitLines(form.features),
      challenges: form.challenges.trim(),
      img: form.img.trim(),
      alt: form.alt.trim(),
      github: form.github.trim(),
      demo: form.demo.trim(),
      screenshots: splitLines(form.screenshots),
      featured: form.featured,
      published: form.published,
    });
  };

  const handleDelete = () => {
    if (isNew) return;
    const confirmed = window.confirm(
      `Delete "${project.title}"?\n\nIt will be removed from the draft project list and permanently deleted when you click Save Changes.`
    );
    if (confirmed) onDelete(project.id);
  };

  const screenshotList = splitLines(form.screenshots);

  return createPortal(
    <div
      className="admin-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="admin-modal project-editor"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-editor-title"
      >
        <div className="admin-modal__header">
          <div>
            <h2 id="project-editor-title" className="admin-modal__title">
              {isNew ? 'Add Project' : 'Edit Project'}
            </h2>
            <p className="admin-modal__subtitle">
              Changes apply to the draft. Use Save Changes in the admin toolbar to publish them.
            </p>
          </div>
          <button
            type="button"
            className="admin-modal__close"
            onClick={onClose}
            aria-label="Close project editor"
          >
            <i className="fas fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <form className="admin-modal__form" onSubmit={handleSubmit} noValidate>
          <div className="admin-modal__body">
            <div className="admin-form-grid">
              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Title *</span>
                <input
                  ref={titleRef}
                  type="text"
                  className="admin-input"
                  value={form.title}
                  onChange={(event) => setField('title', event.target.value)}
                  aria-invalid={Boolean(errors.title)}
                />
                {errors.title && <span className="admin-form-error">{errors.title}</span>}
              </label>

              <label className="admin-field">
                <span className="admin-field__label">Category *</span>
                <select
                  className="admin-input"
                  value={form.cat}
                  onChange={(event) => setField('cat', event.target.value)}
                  aria-invalid={Boolean(errors.cat)}
                >
                  {!categories.some((filter) => filter.value === form.cat) && (
                    <option value={form.cat}>{form.cat || 'Select category'}</option>
                  )}
                  {categories.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>
                {errors.cat && <span className="admin-form-error">{errors.cat}</span>}
              </label>

              <div className="admin-field admin-checkbox-row">
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) => setField('featured', event.target.checked)}
                  />
                  <span>Featured project</span>
                </label>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(event) => setField('published', event.target.checked)}
                  />
                  <span>Published on site</span>
                </label>
              </div>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Short description *</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={2}
                  value={form.desc}
                  onChange={(event) => setField('desc', event.target.value)}
                  aria-invalid={Boolean(errors.desc)}
                />
                {errors.desc && <span className="admin-form-error">{errors.desc}</span>}
              </label>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Full description (details popup)</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={4}
                  value={form.overview}
                  onChange={(event) => setField('overview', event.target.value)}
                />
              </label>

              <label className="admin-field">
                <span className="admin-field__label">GitHub URL</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.github}
                  onChange={(event) => setField('github', event.target.value)}
                  placeholder="https://github.com/…"
                  aria-invalid={Boolean(errors.github)}
                />
                {errors.github && <span className="admin-form-error">{errors.github}</span>}
              </label>

              <label className="admin-field">
                <span className="admin-field__label">Live demo URL</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.demo}
                  onChange={(event) => setField('demo', event.target.value)}
                  placeholder="https://…"
                  aria-invalid={Boolean(errors.demo)}
                />
                {errors.demo && <span className="admin-form-error">{errors.demo}</span>}
              </label>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Technologies (comma separated)</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.tech}
                  onChange={(event) => setField('tech', event.target.value)}
                  placeholder="Java, Spring Boot, React"
                />
              </label>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Main image</span>
                <div className="admin-upload-row">
                  <input
                    type="text"
                    className="admin-input"
                    value={form.img}
                    onChange={(event) => setField('img', event.target.value)}
                    placeholder="/images/project.png or https://…"
                    aria-invalid={Boolean(errors.img)}
                  />
                  <input
                    ref={imgInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="admin-file-input-hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = '';
                      handleUpload('img', file);
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost"
                    onClick={() => imgInputRef.current?.click()}
                    disabled={uploading === 'img'}
                  >
                    <i
                      className={`fas ${uploading === 'img' ? 'fa-spinner fa-spin' : 'fa-upload'}`}
                      aria-hidden="true"
                    />
                    {uploading === 'img' ? 'Uploading…' : 'Upload'}
                  </button>
                </div>
                {errors.img && <span className="admin-form-error">{errors.img}</span>}
                {form.img.trim() && (
                  <div className="admin-image-preview">
                    <img src={resolveMediaUrl(form.img.trim())} alt="Project preview" />
                  </div>
                )}
              </label>

              <label className="admin-field">
                <span className="admin-field__label">Image alt text</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.alt}
                  onChange={(event) => setField('alt', event.target.value)}
                  placeholder="Describe the project image"
                />
              </label>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Key features (one per line)</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={4}
                  value={form.features}
                  onChange={(event) => setField('features', event.target.value)}
                />
              </label>

              <label className="admin-field admin-field--wide">
                <span className="admin-field__label">Challenges &amp; what I learned</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={3}
                  value={form.challenges}
                  onChange={(event) => setField('challenges', event.target.value)}
                />
              </label>

              <div className="admin-field admin-field--wide">
                <label className="admin-field__label" htmlFor="project-screenshots">
                  Screenshots (one image URL per line)
                </label>
                <textarea
                  id="project-screenshots"
                  className="admin-input admin-textarea"
                  rows={3}
                  value={form.screenshots}
                  onChange={(event) => setField('screenshots', event.target.value)}
                  aria-invalid={Boolean(errors.screenshots)}
                />
                <div className="admin-upload-row admin-upload-row--end">
                  <input
                    ref={shotInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="admin-file-input-hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = '';
                      handleUpload('screenshot', file);
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost"
                    onClick={() => shotInputRef.current?.click()}
                    disabled={uploading === 'screenshot'}
                  >
                    <i
                      className={`fas ${uploading === 'screenshot' ? 'fa-spinner fa-spin' : 'fa-image'}`}
                      aria-hidden="true"
                    />
                    {uploading === 'screenshot' ? 'Uploading…' : 'Upload screenshot'}
                  </button>
                </div>
                {errors.screenshots && (
                  <span className="admin-form-error">{errors.screenshots}</span>
                )}
                {screenshotList.length > 0 && (
                  <div className="admin-screenshot-previews">
                    {screenshotList.map((shot, index) => (
                      <img
                        key={`${shot}-${index}`}
                        src={resolveMediaUrl(shot)}
                        alt={`Screenshot ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
            {uploadError && (
              <p className="admin-form-error" role="alert">{uploadError}</p>
            )}
          </div>

          <div className="admin-modal__footer">
            {!isNew && (
              <button
                type="button"
                className="admin-btn admin-btn--danger"
                onClick={handleDelete}
              >
                <i className="fas fa-trash" aria-hidden="true" />
                Delete project
              </button>
            )}
            <span className="admin-modal__footer-spacer" />
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn--primary">
              <i className="fas fa-check" aria-hidden="true" />
              {isNew ? 'Add project' : 'Apply changes'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
