import { useEffect, useRef } from 'react';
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
  SiCplusplus,
  SiReact,
  SiApachemaven,
  SiVite,
  SiMongodb,
  SiBootstrap,
  SiSwagger,
  SiPostman,
  SiIntellijidea,
} from 'react-icons/si';
import { FaJava, FaBrain, FaNetworkWired } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import './TechMarquee.css';

/**
 * Tech stack shown in the hero marquee.
 * Simple Icons for branded logos; FaJava for Java (not in recent Simple Icons);
 * neutral icons for RAG / LLMs, which have no official logo.
 * `color` is the brand color used on hover.
 */
const TECHNOLOGIES = [
  { name: 'Java', Icon: FaJava, color: '#f89820' },
  { name: 'Spring Boot', Icon: SiSpringboot, color: '#6db33f' },
  { name: 'HTML5', Icon: SiHtml5, color: '#e34f26' },
  { name: 'CSS3', Icon: SiCss, color: '#1572b6' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
  { name: 'Python', Icon: SiPython, color: '#3776ab' },
  { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479a1' },
  { name: 'Redis', Icon: SiRedis, color: '#dc382d' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
  { name: 'Git', Icon: SiGit, color: '#f05032' },
  // GitHub's brand black is invisible on the dark background, so use the light mark.
  { name: 'GitHub', Icon: SiGithub, color: '#e6f1ff' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4' },
  { name: 'RAG', Icon: FaNetworkWired, color: 'var(--accent)' },
  { name: 'LLMs', Icon: FaBrain, color: 'var(--accent)' },
  { name: 'C++', Icon: SiCplusplus, color: '#00599c' },
  { name: 'React', Icon: SiReact, color: '#61dafb' },
  { name: 'Maven', Icon: SiApachemaven, color: '#c71a36' },
  { name: 'Vite', Icon: SiVite, color: '#646cff' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47a248' },
  { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952b3' },
  // VS Code is not in Simple Icons; use the dedicated react-icons/vsc mark.
  { name: 'VS Code', Icon: VscVscode, color: '#007acc' },
  { name: 'Swagger', Icon: SiSwagger, color: '#85ea2d' },
  { name: 'Postman', Icon: SiPostman, color: '#ff6c37' },
  // IntelliJ's brand black is invisible on the dark background, so use the light mark.
  { name: 'IntelliJ', Icon: SiIntellijidea, color: '#e6f1ff' },
];

function TechList({ duplicate = false }) {
  return (
    <ul
      className={`tech-marquee__list${duplicate ? ' tech-marquee__list--duplicate' : ''}`}
      aria-hidden={duplicate ? 'true' : undefined}
    >
      {TECHNOLOGIES.map(({ name, Icon, color }) => (
        <li
          key={name}
          className="tech-marquee__item"
          style={{ '--brand-color': color }}
          title={name}
        >
          <Icon className="tech-marquee__icon" aria-hidden="true" />
          <span className="sr-only">{name}</span>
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
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);

  // As the strip scrolls, briefly light up whichever icon passes under the
  // central `</>` divider in its own brand colour.
  useEffect(() => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    if (!marquee || !track) return undefined;

    const items = Array.from(track.querySelectorAll('.tech-marquee__item'));
    if (items.length === 0) return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let activeItem = null;
    let rafId = 0;
    let lastCheck = 0;

    const clearActive = () => {
      if (activeItem) {
        activeItem.classList.remove('is-under-divider');
        activeItem = null;
      }
    };

    const update = (now) => {
      rafId = requestAnimationFrame(update);

      if (motionQuery?.matches) {
        clearActive();
        return;
      }

      // The icons move slowly, so ~30 checks per second is plenty.
      if (now - lastCheck < 33) return;
      lastCheck = now;

      const center = marquee.getBoundingClientRect().left + marquee.offsetWidth / 2;
      let nearest = null;
      let nearestDistance = Infinity;
      let nearestWidth = 0;

      for (const item of items) {
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = item;
          nearestWidth = rect.width;
        }
      }

      // Highlight only while the icon is actually under the divider, rather
      // than keeping an icon coloured across the whole gap between logos.
      const next =
        nearest && nearestDistance <= nearestWidth * 0.85 ? nearest : null;

      if (next !== activeItem) {
        clearActive();
        if (next) {
          next.classList.add('is-under-divider');
          activeItem = next;
        }
      }
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      clearActive();
    };
  }, []);

  return (
    <div
      ref={marqueeRef}
      className={`tech-marquee ${className}`.trim()}
      role="region"
      aria-label="Technologies I work with"
      {...rest}
    >
      <div className="tech-marquee__viewport">
        <div className="tech-marquee__track" ref={trackRef}>
          <TechList />
          <TechList duplicate />
        </div>
      </div>
    </div>
  );
}
