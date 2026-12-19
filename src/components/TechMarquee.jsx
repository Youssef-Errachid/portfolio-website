import {
  SiSpringboot,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiFastapi,
  SiMysql,
  SiRedis,
  SiDocker,
  SiGit,
  SiGithub,
  SiTailwindcss,
} from 'react-icons/si';
import { FaJava, FaBrain, FaNetworkWired } from 'react-icons/fa6';
import './TechMarquee.css';

/**
 * Tech stack shown in the hero marquee.
 * Simple Icons for branded logos; FaJava for Java (not in recent Simple Icons);
 * neutral icons for RAG / LLMs, which have no official logo.
 */
const TECHNOLOGIES = [
  { name: 'Java', Icon: FaJava },
  { name: 'Spring Boot', Icon: SiSpringboot },
  { name: 'HTML5', Icon: SiHtml5 },
  { name: 'CSS3', Icon: SiCss },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Python', Icon: SiPython },
  { name: 'FastAPI', Icon: SiFastapi },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'Redis', Icon: SiRedis },
  { name: 'Docker', Icon: SiDocker },
  { name: 'Git', Icon: SiGit },
  { name: 'GitHub', Icon: SiGithub },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'RAG', Icon: FaNetworkWired },
  { name: 'LLMs', Icon: FaBrain },
];

function TechList({ duplicate = false }) {
  return (
    <ul
      className={`tech-marquee__list${duplicate ? ' tech-marquee__list--duplicate' : ''}`}
      aria-hidden={duplicate ? 'true' : undefined}
    >
      {TECHNOLOGIES.map(({ name, Icon }) => (
        <li key={name} className="tech-marquee__item">
          <Icon className="tech-marquee__icon" aria-hidden="true" />
          <span className="tech-marquee__label">{name}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Auto-scrolling strip of the tech stack, faded at both edges.
 * The list is rendered twice and the track translates by -50% for a seamless loop.
 */
export default function TechMarquee({ className = '', ...rest }) {
  return (
    <div
      className={`tech-marquee ${className}`.trim()}
      role="region"
      aria-label="Technologies I work with"
      {...rest}
    >
      <p className="tech-marquee__eyebrow">Tech I work with</p>
      <div className="tech-marquee__viewport">
        <div className="tech-marquee__track">
          <TechList />
          <TechList duplicate />
        </div>
      </div>
    </div>
  );
}
