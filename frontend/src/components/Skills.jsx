import { useReveal } from '../hooks/useReveal';
import { EditableText, usePortfolioContent } from '../features/admin';
import './Skills.css';

/**
 * Skills section — "Technical Arsenal".
 * Four category cards, each with a CSS-only visual panel containing a
 * frosted glass mini-UI widget, followed by the category title and description.
 * Card copy and chips come from the CMS content layer and are editable in place.
 */

const CHANGE_ROWS = [
  { id: '01', table: 'projects', status: 'live', active: true },
  { id: '02', table: 'users', status: 'active', active: false },
  { id: '03', table: 'migrations', status: 'applied', active: false },
];

function ChipList({ chips, cardIndex }) {
  return (
    <ul className="skills-chips">
      {(Array.isArray(chips) ? chips : []).map((chip, chipIndex) => (
        <EditableText
          key={chipIndex}
          as="li"
          path={`skills.cards.${cardIndex}.chips.${chipIndex}`}
          className="skills-chip"
        />
      ))}
    </ul>
  );
}

function FrontendWidget({ chips, cardIndex }) {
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
      <ChipList chips={chips} cardIndex={cardIndex} />
    </>
  );
}

function BackendWidget({ chips, cardIndex }) {
  return (
    <>
      <div className="skills-request" aria-hidden="true">
        <span className="skills-request-method">GET</span>
        <span className="skills-request-path">/api/projects</span>
        <span className="skills-badge">200 OK</span>
      </div>
      <ChipList chips={chips} cardIndex={cardIndex} />
    </>
  );
}

function DatabasesWidget({ chips, cardIndex }) {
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
      <ChipList chips={chips} cardIndex={cardIndex} />
    </>
  );
}

function WorkflowWidget({ chips, cardIndex }) {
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
      <ChipList chips={chips} cardIndex={cardIndex} />
    </>
  );
}

function renderWidget(card, cardIndex) {
  switch (card.id) {
    case 'frontend':
      return <FrontendWidget chips={card.chips} cardIndex={cardIndex} />;
    case 'backend':
      return <BackendWidget chips={card.chips} cardIndex={cardIndex} />;
    case 'databases':
      return <DatabasesWidget chips={card.chips} cardIndex={cardIndex} />;
    case 'workflow':
      return <WorkflowWidget chips={card.chips} cardIndex={cardIndex} />;
    default:
      return <ChipList chips={card.chips} cardIndex={cardIndex} />;
  }
}

export default function Skills() {
  const skillsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });
  const { content } = usePortfolioContent();
  const skillCards = Array.isArray(content.skills.cards) ? content.skills.cards : [];

  return (
    <section id="skills" tabIndex={-1} ref={skillsRef} className="skills-section">
      <EditableText
        as="h2"
        path="skills.heading"
        className="section-heading"
        data-reveal
      />
      <EditableText
        as="p"
        path="skills.subtitle"
        multiline
        className="skills-subtitle"
        data-reveal
      />

      <div className="skills-cards">
        {skillCards.map((card, cardIndex) => (
          <article
            key={card.id || cardIndex}
            className={`skills-card skills-card--${card.id}`}
            data-reveal
          >
            <div className="skills-panel">
              <div className="skills-widget">{renderWidget(card, cardIndex)}</div>
            </div>

            <div className="skills-card-body">
              <EditableText
                as="h3"
                path={`skills.cards.${cardIndex}.title`}
                className="skills-card-title"
              />
              <EditableText
                as="p"
                path={`skills.cards.${cardIndex}.description`}
                multiline
                className="skills-card-description"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
