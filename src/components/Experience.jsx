import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/gsap';

/**
 * Experience Timeline section — modern design with GSAP scroll animations.
 */
export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const itemsRef = useRef([]);

  // Experience data
  const experiences = [
    {
      icon: 'fas fa-briefcase',
      date: 'Oct 2026 — Jan 2027',
      title: 'Software Developer Intern',
      org: 'SNRT, Rabat',
      desc: 'Building an intelligent RAG search system over documents (PDF, DOCX, CSV, XML) and audio with my teammate Ayoub Sofi. The pipeline uses Apache Tika with OCR and ffmpeg + faster-whisper for extraction, MongoDB for storage, Apache Solr for BM25 and vector indexing, and a FastAPI + React frontend with a local LLM via Ollama, all containerized with Docker.',
      tags: ['RAG', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Docker'],
      current: true,
    },
    {
      icon: 'fas fa-university',
      date: 'Jan 2026 — Sep 2026',
      title: 'Full-Stack Java &amp; React Bootcamp',
      org: 'École Numérique Ahmed Al Hansali (ENAA), Beni Mellal',
      desc: 'Completed an intensive 9-month program covering Java/OOP, Java EE (Servlets, JPA, Thymeleaf), Spring Boot REST APIs, Spring Security + JWT, Docker and CI/CD (Jenkins, GitHub Actions), React (hooks, Router, Redux Toolkit, testing), and microservices with Spring Cloud. Included a first look at LLMs, RAG, and AI agents.',
      tags: ['Java', 'Spring Boot', 'React', 'Spring Cloud', 'Docker', 'CI/CD', 'LLMs/RAG'],
      current: false,
    },
    {
      icon: 'fas fa-laptop-code',
      date: '2023 — Present',
      title: 'Full-Stack Developer in Growth',
      org: 'Self-taught builder of modern web and backend solutions',
      desc: 'I&apos;m focused on building secure, modern applications with Java, Spring Boot, React, and REST APIs. My work centers on turning real-world ideas into practical projects with strong architecture, clean code, and a problem-solving mindset.',
      tags: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Clean Architecture'],
      current: false,
    },
    {
      icon: 'fas fa-graduation-cap',
      date: '2020 — 2021',
      title: 'Baccalauréat Sciences de la Vie et de la Terre',
      org: 'Lycée Moulay Rachid, Aguelmous',
      desc: 'Completed a scientific baccalaureate that sharpened my analytical thinking, discipline, and ability to approach challenges with a methodical mindset.',
      tags: ['Science', 'Mathematics', 'Analytical Thinking'],
      current: false,
    },
  ];

  // GSAP ScrollTrigger animations
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 25%',
            scrub: 0.5,
          },
        });

        // Animate the vertical line drawing
        tl.fromTo(
          timelineRef.current,
          { '--line-height': '0%' },
          { '--line-height': '100%', duration: 1, ease: 'none' },
          0
        );

        // Staggered reveal of timeline items
        gsap.fromTo(
          itemsRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Animate icons with a subtle pulse
        itemsRef.current.forEach((item, index) => {
          const icon = item.querySelector('.timeline-icon');
          if (icon) {
            gsap.fromTo(
              icon,
              { scale: 0, rotation: -180 },
              {
                scale: 1,
                rotation: 0,
                duration: 0.6,
                ease: 'back.out(1.7)',
                delay: index * 0.15 + 0.2,
                scrollTrigger: {
                  trigger: item,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="experience" ref={sectionRef}>
      <h2 className="section-heading" data-reveal>My Journey</h2>
      <div className="timeline-modern" ref={timelineRef}>
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="timeline-item-modern"
            ref={(el) => (itemsRef.current[index] = el)}
            data-current={exp.current}
          >
            <div className="timeline-marker">
              <div className="timeline-icon-modern">
                <i className={exp.icon} aria-hidden="true" />
              </div>
              {exp.current && <span className="current-badge">Current</span>}
            </div>
            <div className="timeline-card">
              <div className="timeline-card-header">
                <span className="timeline-date">{exp.date}</span>
                <h3 className="timeline-title">{exp.title}</h3>
                <p className="timeline-org">{exp.org}</p>
              </div>
              <p className="timeline-desc">{exp.desc}</p>
              <div className="timeline-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="timeline-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
