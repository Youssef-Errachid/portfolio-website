import { useCallback, useEffect, useRef, useState } from 'react';
import { useGithub } from '../GithubProvider';
import { repoKeyFromUrl, LANG_COLORS, timeAgo } from '../utils';
import ProjectModal from './ProjectModal';
import { useReveal } from '../../../hooks/useReveal';
import { scheduleRefresh } from '../../../animations/gsap';
import {
  EditableText,
  ProjectEditor,
  usePortfolioContent,
} from '../../admin';
import { resolveMediaUrl } from '../../../utils/media';

function createProjectId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `project-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Projects section with filter tabs.
 * Project cards are enriched with stars / forks / last update from the snapshot,
 * a details popup per project, and a live GitHub panel replaces the static CTA.
 * Manual projects come from the CMS content layer; admins can add, edit,
 * reorder, publish/unpublish and delete them while Edit Mode is active.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [editor, setEditor] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const closeEditor = useCallback(() => setEditor(null), []);
  const { data: githubData } = useGithub();
  const repoMap = githubData?.repoMap || {};

  const {
    projects,
    filters,
    isEditing,
    updateProject,
    addProject,
    deleteProject,
    moveProject,
  } = usePortfolioContent();

  // Reveal for section heading and filter tabs
  const projectsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  // Stop clicks on links inside a card from also opening the popup
  const stop = (e) => e.stopPropagation();

  const visible = projects.filter(
    (p) => activeFilter === 'all' || p.cat === activeFilter
  );

  // ── Horizontal carousel ──
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  // Back to the first card when the filter changes, and keep arrows in sync on resize
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    updateEdges();
    window.addEventListener('resize', updateEdges);
    // Refresh ScrollTrigger when filter changes (layout changes)
    scheduleRefresh();
    return () => window.removeEventListener('resize', updateEdges);
  }, [activeFilter, updateEdges]);

  // Recalculate layout after project edits / mode switches
  useEffect(() => {
    updateEdges();
    scheduleRefresh();
  }, [projects.length, isEditing, updateEdges]);

  // Details popup is for visitors/preview only; edit mode uses the editor modal
  useEffect(() => {
    if (isEditing) setSelected(null);
  }, [isEditing]);

  // Close popups if their target disappears
  useEffect(() => {
    if (selected && !projects.some((p) => p.id === selected.id)) {
      setSelected(null);
    }
  }, [projects, selected]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.project');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  const openAddEditor = () => {
    const categories = filters.filter((filter) => filter.value !== 'all');
    setEditor({
      isNew: true,
      project: {
        id: createProjectId(),
        title: '',
        cat: categories[0]?.value || '',
        img: '',
        alt: '',
        github: '',
        demo: '',
        desc: '',
        overview: '',
        tech: [],
        features: [],
        challenges: '',
        screenshots: [],
        featured: false,
        published: true,
        order: projects.length,
      },
    });
  };

  const openEditEditor = (project) => {
    setEditor({ isNew: false, project });
  };

  const handleEditorSave = (project) => {
    if (editor?.isNew) {
      addProject(project);
      setActiveFilter('all');
    } else {
      updateProject(project.id, project);
    }
    setEditor(null);
  };

  const handleEditorDelete = (id) => {
    deleteProject(id);
    setEditor(null);
  };

  const handleCardDelete = (event, project) => {
    event.stopPropagation();
    const confirmed = window.confirm(
      `Delete "${project.title}"?\n\nThe project will be removed from the draft list and permanently deleted when you click Save Changes.`
    );
    if (confirmed) deleteProject(project.id);
  };

  return (
    <section id="projects" tabIndex={-1} ref={projectsRef}>
      <EditableText
        as="h2"
        path="projects.heading"
        className="section-heading"
        data-reveal
      />

      {isEditing && (
        <div className="projects-admin-bar" data-admin-allow-nav>
          <span>
            {projects.length} project{projects.length === 1 ? '' : 's'} in draft
            {' · '}changes are saved with the toolbar Save Changes button
          </span>
          <button type="button" className="admin-btn admin-btn--primary" onClick={openAddEditor}>
            <i className="fas fa-plus" aria-hidden="true" />
            Add Project
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="projects-filter" data-reveal>
        {filters.map((f, index) => (
          <button
            key={f.value}
            className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
            data-filter={f.value}
            onClick={() => setActiveFilter(f.value)}
          >
            <EditableText
              as="span"
              path={`projectFilters.${index}.label`}
            />
          </button>
        ))}
      </div>

      {/* Project carousel (horizontal) */}
      <div className="projects-carousel" data-reveal>
        <button
          type="button"
          className="carousel-arrow prev"
          onClick={() => scrollByCard(-1)}
          disabled={edges.start}
          aria-label="Previous projects"
        >
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="projects-grid projects-track" ref={trackRef} onScroll={updateEdges}>
          {visible.map((p) => {
            const repoLive = repoMap[repoKeyFromUrl(p.github)];
            const live = p.demo ? { ...repoLive, homepage: p.demo } : repoLive;
            return (
              <div
                key={p.id}
                className={`project project-clickable${isEditing && p.published === false ? ' project--unpublished' : ''}`}
                data-cat={p.cat}
                onClick={() => {
                  if (isEditing) openEditEditor(p);
                  else setSelected(p);
                }}
              >
                {isEditing && (
                  <>
                    {p.published === false && (
                      <span className="project-admin-badge">Unpublished</span>
                    )}
                    {p.published !== false && p.featured && (
                      <span className="project-admin-badge">Featured</span>
                    )}
                    <div className="project-admin-actions">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveProject(p.id, -1);
                        }}
                        disabled={projects.findIndex((item) => item.id === p.id) <= 0}
                        title="Move project earlier"
                        aria-label={`Move ${p.title} earlier`}
                      >
                        <i className="fas fa-arrow-up" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveProject(p.id, 1);
                        }}
                        disabled={
                          projects.findIndex((item) => item.id === p.id)
                          >= projects.length - 1
                        }
                        title="Move project later"
                        aria-label={`Move ${p.title} later`}
                      >
                        <i className="fas fa-arrow-down" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditEditor(p);
                        }}
                        title="Edit project"
                        aria-label={`Edit ${p.title}`}
                      >
                        <i className="fas fa-pen" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleCardDelete(e, p)}
                        title="Delete project"
                        aria-label={`Delete ${p.title}`}
                      >
                        <i className="fas fa-trash" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
                <div className="project-img">
                  <img src={resolveMediaUrl(p.img)} alt={p.alt} />
                </div>
                <div className="project-content">
                  <div className="project-top">
                    <i className="far fa-folder folder-icon"></i>
                    <div className="project-links">
                      {live?.homepage && (
                        <a href={live.homepage} target="_blank" rel="noopener noreferrer" aria-label="Live demo" onClick={stop}>
                          <i className="fas fa-external-link-alt"></i>
                        </a>
                      )}
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" onClick={stop}>
                          <i className="fab fa-github"></i>
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="project-title">{p.title}</h3>

                  {repoLive && (
                    <div className="project-gh-meta">
                      {live.language && (
                        <span>
                          <i className="gh-dot" style={{ background: LANG_COLORS[live.language] || 'var(--accent)' }}></i>
                          {live.language}
                        </span>
                      )}
                      <span><i className="far fa-star"></i> {repoLive.stars}</span>
                      <span><i className="fas fa-code-branch"></i> {repoLive.forks}</span>
                      <span>Updated {timeAgo(repoLive.pushedAt)}</span>
                    </div>
                  )}

                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tech">
                    {p.tech.map((t, techIndex) => (
                      <span key={`${t}-${techIndex}`}>{t}</span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <button
                      type="button"
                      className="project-more-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isEditing) openEditEditor(p);
                        else setSelected(p);
                      }}
                      aria-label={`${isEditing ? 'Edit' : 'Open details for'} ${p.title}`}
                    >
                      {isEditing ? 'Edit' : 'More'}{' '}
                      <i className={`fas ${isEditing ? 'fa-pen' : 'fa-plus'}`}></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-arrow next"
          onClick={() => scrollByCard(1)}
          disabled={edges.end}
          aria-label="Next projects"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      {visible.length === 0 && (
        <p className="projects-empty-note" data-reveal>
          No projects match this filter yet.
        </p>
      )}

      {/* Project details popup */}
      {selected && !isEditing && (
        <ProjectModal
          key={selected.id}
          project={selected}
          live={repoMap[repoKeyFromUrl(selected.github)]}
          demo={selected.demo}
          onClose={closeModal}
        />
      )}

      {/* Project editor modal (Edit Mode only) */}
      {isEditing && editor && (
        <ProjectEditor
          key={editor.project.id}
          project={editor.project}
          isNew={editor.isNew}
          filters={filters}
          onSave={handleEditorSave}
          onDelete={handleEditorDelete}
          onClose={closeEditor}
        />
      )}
    </section>
  );
}
