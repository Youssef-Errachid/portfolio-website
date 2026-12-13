import { useCallback, useEffect, useRef, useState } from 'react';
import { useGithub } from '../GithubProvider';
import { repoNameFromUrl, LANG_COLORS, timeAgo } from '../utils';
import ProjectModal from './ProjectModal';
import { useReveal } from '../../../hooks/useReveal';
import { scheduleRefresh } from '../../../animations/gsap';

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
const PROJECTS = [
  {
    id: 'doc-audio-search',
    cat: 'python',
    img: '/images/docai.webp',
    alt: 'Intelligent Document & Audio Search – RAG search over documents and audio',
    github: 'https://github.com/Youssef-Errachid/intelligent-document-audio-search--system',
    title: 'Intelligent Document & Audio Search – RAG Search System',
    desc: 'A full-stack search engine over PDFs, DOCX, CSV, XML and audio recordings, with keyword, semantic and hybrid search plus an AI assistant that answers with cited sources.',
    tech: ['Python', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Whisper', 'Apache Tika', 'Docker'],
    overview:
      'An internship project: a RAG-based system that makes documents and audio searchable by keywords or by meaning. Files go through an extraction pipeline (Tika with OCR for documents, ffmpeg + faster-whisper for audio), get stored in MongoDB, then indexed in Solr for both BM25 keyword search and vector (KNN) search. A FastAPI backend serves the search and the assistant to a React frontend, and every result points back to its source file, with timestamps for audio.',
    features: [
      'Hybrid search merging BM25 and vector results with Reciprocal Rank Fusion',
      'AI assistant (RAG) powered by a local LLM through Ollama, citing the passages it used',
      'Audio transcription with timestamps, so results jump to the exact moment',
      'OCR extraction for scanned documents via Apache Tika',
      'Duplicate detection with file, audio and text hashes (SHA-256)',
      'Falls back to keyword search automatically when the embedding model is down',
    ],
    challenges:
      'My first project in Python and FastAPI. The hardest part was combining keyword and semantic results whose scores are not comparable, which I solved with rank-based fusion (RRF), and keeping the assistant grounded in the documents instead of inventing answers.',
    screenshots: [
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-25.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-41.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-51.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-59.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-02-09.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-44.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-54.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-40.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-50.png',
    ],
  },
  {
    id: 'e-social',
    cat: 'java',
    img: '/images/e-social-systems.png',
    alt: 'e-Social Systems – Java EE Social Security Management Platform',
    github: 'https://github.com/Youssef-Errachid/e-Social-Systems.git',
    title: 'e-Social Systems – Enterprise Social Security Application',
    desc: 'A full-stack Java EE app that simulates a social security platform for managing employers, workers, declarations, and contribution rules.',
    tech: ['Java EE', 'Servlets & JSP', 'JPA / Hibernate', 'MySQL', 'Tomcat', 'MVC Architecture'],
  },
  {
    id: 'finpay',
    cat: 'java',
    img: '/images/finpay.png',
    alt: 'FinPay – Payment Management System',
    github: 'https://github.com/Youssef-Errachid/FinPay',
    title: 'FinPay – Payment & Invoicing Management System',
    desc: 'A Java FinTech app for managing clients, invoices, payments, commissions, and financial reports in one place.',
    tech: ['Java', 'JDBC', 'MySQL', 'PDF Generation', 'Excel Export', 'OOP', 'Maven'],
  },
  {
    id: 'xtrade',
    cat: 'java',
    img: '/images/XTrade.png',
    alt: 'XTrade – Simplified Trading System',
    github: 'https://github.com/Youssef-Errachid/Xtrade-App',
    title: 'XTrade – Simplified Trading System',
    desc: 'A Java console app that simulates trading with portfolios, asset transactions, and transaction history tracking.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'ebank',
    cat: 'java',
    img: '/images/E-bank.png',
    alt: 'E-BANK – Bank Management System',
    github: 'https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System',
    title: 'E-BANK – Bank Management System',
    desc: 'A Java console banking app for managing accounts, deposits, withdrawals, transfers, and basic account operations.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'course',
    cat: 'java',
    img: '/images/course-management.png',
    alt: 'Online Course Management System – Java Console App',
    github: 'https://github.com/Youssef-Errachid/System-de-gestion-de-cours-en-line.git',
    title: 'EduManager – Online Course Management System',
    desc: 'A Java console app for managing students, instructors, courses, and registrations in an online learning system.',
    tech: ['Java', 'OOP', 'Collections Framework', 'Console App', 'Input Validation'],
  },
  {
    id: 'library',
    cat: 'javascript',
    img: '/images/library-system.png',
    alt: 'Library Management System – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Library-Management-System',
    title: 'BiblioManager – Library Management System',
    desc: 'A Node.js console app that simulates library operations for books, subscribers, and borrowing transactions.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Relational Logic', 'State Management'],
  },
  {
    id: 'todo',
    cat: 'javascript',
    img: '/images/todo-list.png',
    alt: 'To-Do List – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Todo-List-Manager',
    title: 'Taskify – Interactive To-Do List Manager',
    desc: 'A Node.js console app for creating, updating, completing, and organizing daily tasks with CRUD operations.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'CRUD Operations', 'Array Manipulation'],
  },
  {
    id: 'calculator',
    cat: 'javascript',
    img: '/images/calculator.png',
    alt: 'JavaScript Console Calculator App',
    github: 'https://github.com/Youssef-Errachid/calculator-project',
    title: 'JS CALCULATOR – JavaScript Console App',
    desc: 'A Node.js console calculator for arithmetic and scientific operations with history tracking and validation.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Data Validation', 'Data Structures'],
  },
  {
    id: 'rps',
    cat: 'cpp',
    img: '/images/rock-paper-scissors.png',
    alt: 'Rock Paper Scissors Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Rock-Paper-ScissRock-Paper-Scissors-gameors-game/tree/master',
    title: 'ROCK PAPER SCISSORS GAME – C++ Console App',
    desc: 'A C++ console game where players compete against the computer in Rock, Paper, Scissors with score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Logic'],
  },
  {
    id: 'mathquiz',
    cat: 'cpp',
    img: '/images/math-quiz-game.png',
    alt: 'Math Quiz Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Math-Quiz-Game/blob/master/MathOperationsQuiz.cpp',
    title: 'MATH QUIZ GAME – C++ Console App',
    desc: 'A C++ quiz game that generates math questions with multiple difficulty levels and score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Generation'],
  },
];

const FILTERS = [
  { label: 'All Projects', value: 'all' },
  { label: 'Python / AI', value: 'python' },
  { label: 'Java / Java EE', value: 'java' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'C++', value: 'cpp' },
];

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
    <section id="projects" ref={projectsRef}>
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
          const repoLive = repoMap[repoNameFromUrl(p.github)];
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
          live={repoMap[repoNameFromUrl(selected.github)]}
          demo={selected.demo}
          onClose={closeModal}
        />
      )}
    </section>
  );
}