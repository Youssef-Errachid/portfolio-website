import { useReveal } from "../hooks/useReveal";
import { EditableText, usePortfolioContent } from "../features/admin";

/**
 * About section — preserves all original HTML structure, inline styles, and classes.
 */
export default function About() {
  const aboutRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });
  const { content } = usePortfolioContent();
  const about = content.about;
  const paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];
  const principles = Array.isArray(about.principles) ? about.principles : [];
  const stats = Array.isArray(about.stats) ? about.stats : [];

  return (
    <section id="about" className="section-container" tabIndex={-1} ref={aboutRef}>
      <EditableText
        as="h2"
        path="about.heading"
        className="section-heading"
        data-reveal
      />
      <div className="about-inner">
        <div className="about-text">
          {paragraphs.map((paragraph, index) => (
            <EditableText
              key={index}
              as="p"
              path={`about.paragraphs.${index}`}
              multiline
              data-reveal
            />
          ))}
          <ul
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              margin: '20px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--fs-sm)',
            }}
          >
            {principles.map((principle, index) => (
              <li key={index} data-reveal>
                <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
                <EditableText as="span" path={`about.principles.${index}`} />
              </li>
            ))}
          </ul>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item" data-reveal>
                <EditableText
                  as="div"
                  path={`about.stats.${index}.value`}
                  className="stat-num"
                />
                <EditableText
                  as="div"
                  path={`about.stats.${index}.label`}
                  className="stat-text"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
