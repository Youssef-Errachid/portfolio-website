/**
 * Portfolio Projects — Single Source of Truth
 * Plain ESM, no JSX, no React dependencies.
 * Used by: src/features/github/components/Projects.jsx
 * Build scripts derive repo keys from this data.
 */

export const PROJECTS = [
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

export const FILTERS = [
  { label: 'All Projects', value: 'all' },
  { label: 'Python / AI', value: 'python' },
  { label: 'Java / Java EE', value: 'java' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'C++', value: 'cpp' },
];

/**
 * Extract lowercase "owner/repo" key from a GitHub URL.
 * Handles .git suffix, /tree/branch, /blob/path, etc.
 */
export function repoKeyFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return `${owner}/${repo}`.replace(/\.git$/, '').toLowerCase();
  } catch {
    return '';
  }
}

/** Get all repo keys for this portfolio */
export const REPO_KEYS = PROJECTS.map(p => repoKeyFromUrl(p.github)).filter(Boolean);

// TODO(verify): library-management-system and todo-list-manager are missing from GitHub API response.
// Check if these repos exist on GitHub with these exact names (case-sensitive), or if they are private/forks.
// URLs: Library-Management-System, Todo-List-Manager