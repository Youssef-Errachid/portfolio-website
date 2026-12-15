import { useReveal } from "../hooks/useReveal";

/**
 * Skills section with four skill cards: Frontend, Backend, Databases, Tools.
 * Preserves all original classes and skill tags.
 */
export default function Skills() {
  const skillsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section id="skills" tabIndex={-1} ref={skillsRef}>
      <h2 className="section-heading" data-reveal>Technical Arsenal</h2>
      <div className="skills-grid">

        {/* Frontend */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-code skill-icon"></i>
          <h3>Frontend</h3>
          <div className="skill-list">
            {['HTML5','CSS3','JavaScript','TypeScript','React.js','React Router','Redux Toolkit','React Hook Form','Yup / Zod','Tailwind CSS','Bootstrap','Material UI','Lucide React','React Icons','Axios'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Backend */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-layer-group skill-icon"></i>
          <h3>Backend</h3>
          <div className="skill-list">
            {['C++','Java','Python','Spring Framework','Spring Boot','Spring Security','Spring Data JPA','JPA / Hibernate','Liquibase','MapStruct','FastAPI','REST APIs','JWT','JUnit','Mockito'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Databases */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-database skill-icon"></i>
          <h3>Databases</h3>
          <div className="skill-list">
            {['MySQL','SQL','MongoDB','H2'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-tools skill-icon"></i>
          <h3>Tools &amp; Workflow</h3>
          <div className="skill-list">
            {['Git','GitHub','Docker','Docker Compose','Swagger','Maven','IntelliJ IDEA','VS Code','Postman','Agile / Scrum','Vercel','Netlify','Render','GitHub Actions','Jenkins','Nginx','Jest','Cypress'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* AI & Search */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-brain skill-icon"></i>
          <h3>AI &amp; Search</h3>
          <div className="skill-list">
            {['RAG','Ollama','LLMs / Prompt Engineering','Apache Solr','Vector Search','Whisper','Apache Tika'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
