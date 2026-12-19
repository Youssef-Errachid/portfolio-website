import { useReveal } from "../hooks/useReveal";

/**
 * About section — preserves all original HTML structure, inline styles, and classes.
 */
export default function About() {
  const aboutRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section id="about" className="section-container" tabIndex={-1} ref={aboutRef}>
      <h2 className="section-heading" data-reveal>About Me</h2>
      <div className="about-inner">
        <div className="about-text">
          <p data-reveal>
            Hello! My name is Youssef and I enjoy creating things that live on
            the internet. My interest in software development started back
            when I began dissecting complex problems and realized the power of
            architecting elegant solutions.
          </p>
          <p data-reveal>
            At 25, I completed ENAA&apos;s Full-Stack Java &amp; React bootcamp
            (2026) and I am now interning at SNRT. My journey is driven by an
            unwavering passion for technology and a proactive, self-taught
            approach. I dedicate my time to personal projects, mastering robust
            backend logic, and crafting intuitive user interfaces.
          </p>
          <p data-reveal>Here are a few principles that drive my work:</p>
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
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Algorithmic Prowess
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Project-Centric Dev
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Full-Stack Aspiration
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Perpetual Growth
            </li>
          </ul>

          <div className="about-stats">
            <div className="stat-item" data-reveal>
              <div className="stat-num">2+</div>
              <div className="stat-text">Years of Coding Experience</div>
            </div>
            <div className="stat-item" data-reveal>
              <div className="stat-num">10+</div>
              <div className="stat-text">Completed Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
