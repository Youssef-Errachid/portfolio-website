import { useReveal } from '../hooks/useReveal';
import './Skills.css';

/**
 * Skills section — "Technical Arsenal".
 * Four category cards, each with a CSS-only visual panel containing a
 * frosted glass mini-UI widget, followed by the category title and description.
 * Skills are kept in the SKILL_CARDS array below and rendered with .map().
 */

const SKILL_CARDS = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, accessible interfaces built with React and modern CSS.',
    chips: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
      'Lucide React',
      'React Icons',
      'Axios',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Secure, scalable REST APIs with Java and the Spring ecosystem.',
    chips: [
      'Java',
      'C++',
      'Spring Framework',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'REST APIs',
      'JWT',
      'JUnit',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational data modelling and efficient queries with MySQL.',
    chips: ['MySQL', 'SQL'],
  },
  {
    id: 'workflow',
    title: 'Tools & Workflow',
    description: 'Version control, containers, testing and deployment from code to production.',
    chips: [
      'Git',
      'GitHub',
      'Docker',
      'Swagger',
      'Maven',
      'IntelliJ IDEA',
      'VS Code',
      'Postman',
      'Agile / Scrum',
      'Vercel',
      'Netlify',
      'Render',
    ],
  },
];

const CHANGE_ROWS = [
  { id: '01', table: 'projects', status: 'live', active: true },
  { id: '02', table: 'users', status: 'active', active: false },
  { id: '03', table: 'migrations', status: 'applied', active: false },
];

function ChipList({ chips }) {
  return (
    <ul className="skills-chips">
      {chips.map((chip) => (
        <li key={chip} className="skills-chip">
          {chip}
        </li>
      ))}
    </ul>
  );
}

function FrontendWidget({ chips }) {
  return (
    <>
      <div className="skills-browser-bar" aria-hidden="true">
        <span className="skills-browser-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="skills-browser-url">localhost:5173</span>
      </div>
      <ChipList chips={chips} />
    </>
  );
}

function BackendWidget({ chips }) {
  return (
    <>
      <div className="skills-request" aria-hidden="true">
        <span className="skills-request-method">GET</span>
        <span className="skills-request-path">/api/projects</span>
        <span className="skills-badge">200 OK</span>
      </div>
      <ChipList chips={chips} />
    </>
  );
}

function DatabasesWidget({ chips }) {
  return (
    <>
      <div className="skills-table" aria-hidden="true">
        <div className="skills-table-row skills-table-row--head">
          <span>id</span>
          <span>table</span>
          <span>status</span>
        </div>
        {CHANGE_ROWS.map((row) => (
          <div
            key={row.id}
            className={`skills-table-row${row.active ? ' skills-table-row--active' : ''}`}
          >
            <span>{row.id}</span>
            <span>{row.table}</span>
            <span className="skills-table-status">{row.status}</span>
          </div>
        ))}
      </div>
      <ChipList chips={chips} />
    </>
  );
}

function WorkflowWidget({ chips }) {
  return (
    <>
      <div className="skills-pipeline" aria-hidden="true">
        <div className="skills-pipeline-track">
          <span className="skills-pipeline-line" />
          <span className="skills-pipeline-dot" />
          <span className="skills-pipeline-dot" />
          <span className="skills-pipeline-dot skills-pipeline-dot--active" />
        </div>
        <p className="skills-pipeline-label">commit &rarr; build &rarr; deploy</p>
      </div>
      <ChipList chips={chips} />
    </>
  );
}

function renderWidget(card) {
  switch (card.id) {
    case 'frontend':
      return <FrontendWidget chips={card.chips} />;
    case 'backend':
      return <BackendWidget chips={card.chips} />;
    case 'databases':
      return <DatabasesWidget chips={card.chips} />;
    case 'workflow':
      return <WorkflowWidget chips={card.chips} />;
    default:
      return <ChipList chips={card.chips} />;
  }
}

export default function Skills() {
  const skillsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section id="skills" tabIndex={-1} ref={skillsRef} className="skills-section">
      <h2 className="section-heading" data-reveal>
        Technical Arsenal
      </h2>
      <p className="skills-subtitle" data-reveal>
        The tools and technologies I use to design, build and ship full-stack applications.
      </p>

      <div className="skills-cards">
        {SKILL_CARDS.map((card) => (
          <article
            key={card.id}
            className={`skills-card skills-card--${card.id}`}
            data-reveal
          >
            <div className="skills-panel">
              <div className="skills-widget">{renderWidget(card)}</div>
            </div>

            <div className="skills-card-body">
              <h3 className="skills-card-title">{card.title}</h3>
              <p className="skills-card-description">{card.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
