import { useCallback, useEffect, useRef, useState } from 'react';
import { useGithub } from '../GithubProvider';
import { repoKeyFromUrl, LANG_COLORS, timeAgo } from '../utils';
import ProjectModal from './ProjectModal';
import { useReveal } from '../../../hooks/useReveal';
import { scheduleRefresh } from '../../../animations/gsap';
import { PROJECTS, FILTERS } from '../../../data/projects';

/**
 * Each project can also have OPTIONAL fields that only show in the details popup:
 *
 *   overview: 'A longer paragraph about the project, the problem it solves, your role...',
 *   features: ['Feature one', 'Feature two', 'Feature three'],
 *   challenges: 'What was hard and how you solved it.',
 *   demo: 'https://your-live-demo.com',   // overrides the GitHub "Website" field
 *   screenshots: ['/images/finpay-2.png', '/images/finpay-3.png'],
 *
 * Leave them out and the popup simply skips those sections.
 */

/**
 * Projects section with filter tabs.
 * Project cards are enriched with stars / forks / last update from the snapshot,
 * a details popup per project, and a live GitHub panel replaces the static CTA.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const { data: githubData } = useGithub();
  const repoMap = githubData?.repoMap || {};

  // Reveal for section heading and filter tabs
  const projectsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  // Stop clicks on links inside a card from also opening the popup
  const stop = (e) => e.stopPropagation();

  const visible = PROJECTS.filter(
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

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.project');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  return (
    <section id="projects" tabIndex={-1} ref={projectsRef}>
      <h2 className="section-heading" data-reveal>Some Things I&apos;ve Built</h2>

      {/* Filter Tabs */}
      <div className="projects-filter" data-reveal>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
            data-filter={f.value}
            onClick={() => setActiveFilter(f.value)}
          >
            {f.label}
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
              className="project project-clickable"
              data-cat={p.cat}
              role="button"
              tabIndex={0}
              aria-label={`Open details for ${p.title}`}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(p);
                }
              }}
            >
              <div className="project-img">
                <img src={p.img} alt={p.alt} />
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
                    <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" onClick={stop}>
                      <i className="fab fa-github"></i>
                    </a>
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
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-footer">
                  <button
                    type="button"
                    className="project-more-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(p);
                    }}
                    tabIndex={-1}
                  >
                    More <i className="fas fa-plus"></i>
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

      {/* Project details popup */}
      {selected && (
        <ProjectModal
          key={selected.id}
          project={selected}
          live={repoMap[repoKeyFromUrl(selected.github)]}
          demo={selected.demo}
          onClose={closeModal}
        />
      )}
    </section>
  );
}