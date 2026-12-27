import { useRef } from 'react';
import { useGSAP } from '../animations/gsap';
import { useReveal } from '../hooks/useReveal';
import { gsap, prefersReducedMotion } from '../animations/gsap';
import { EditableText, usePortfolioContent } from '../features/admin';

/**
 * Experience Timeline section — modern design with GSAP scroll animations.
 */
export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const itemsRef = useRef([]);
  const headingRef = useReveal({ selector: '[data-reveal]', stagger: 0 });
  const { content } = usePortfolioContent();
  const experiences = Array.isArray(content.experience.items)
    ? content.experience.items
    : [];

  // GSAP ScrollTrigger animations (mount-only so inline editing never replays them)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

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
        const icon = item.querySelector('.timeline-icon-modern');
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
    },
    { scope: sectionRef }
  );

  return (
    <section id="experience" tabIndex={-1} ref={sectionRef}>
      <EditableText
        as="h2"
        path="experience.heading"
        className="section-heading"
        ref={headingRef}
        data-reveal
      />
      <div className="timeline-modern" ref={timelineRef}>
        {experiences.map((exp, index) => (
          <div
            key={exp.id || index}
            className="timeline-item-modern"
            ref={(el) => (itemsRef.current[index] = el)}
            data-current={exp.current}
          >
            <div className="timeline-marker">
              <div className="timeline-icon-modern">
                <i className={exp.icon || 'fas fa-briefcase'} aria-hidden="true" />
              </div>
              {exp.current && <span className="current-badge">Current</span>}
            </div>
            <div className="timeline-card">
              <div className="timeline-card-header">
                <EditableText
                  as="span"
                  path={`experience.items.${index}.date`}
                  className="timeline-date"
                />
                <EditableText
                  as="h3"
                  path={`experience.items.${index}.title`}
                  className="timeline-title"
                />
                <EditableText
                  as="p"
                  path={`experience.items.${index}.org`}
                  className="timeline-org"
                />
              </div>
              <EditableText
                as="p"
                path={`experience.items.${index}.desc`}
                multiline
                className="timeline-desc"
              />
              <div className="timeline-tags">
                {(Array.isArray(exp.tags) ? exp.tags : []).map((tag, tagIndex) => (
                  <EditableText
                    key={tagIndex}
                    as="span"
                    path={`experience.items.${index}.tags.${tagIndex}`}
                    className="timeline-tag"
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
