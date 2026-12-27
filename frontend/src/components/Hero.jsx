import { useTypewriter } from "../hooks/useTypewriter";
import { useReveal } from "../hooks/useReveal";
import { useScrollHint } from "../hooks/useScrollHint";
import TechMarquee from "./TechMarquee";
import CodeDivider from "./CodeDivider";
import PixelReveal from "./PixelReveal";
import { useRef, useState } from "react";
import { scrollToSection } from "../utils/scroll";
import {
  EditableImage,
  EditableLink,
  EditableText,
  usePortfolioContent,
} from "../features/admin";
import { resolveMediaUrl } from "../utils/media";

/**
 * Hero section with typewriter effect, profile image, and CTA buttons.
 * All personal copy, links and imagery come from the CMS content layer and
 * become editable in place while Edit Mode is on.
 */
export default function Hero() {
  const {
    content,
    isEditing,
    updateContent,
  } = usePortfolioContent();
  const hero = content.hero;
  const site = content.site;
  const phrases = Array.isArray(hero.subtitlePhrases) && hero.subtitlePhrases.length > 0
    ? hero.subtitlePhrases
    : [];
  const typewriterText = useTypewriter(phrases);
  const heroContentRef = useReveal({ selector: '[data-reveal]', stagger: 0.1 });
  const heroImageRef = useReveal({ selector: '[data-reveal]', stagger: 0 });
  const heroSectionRef = useRef(null);
  const [imgFailedSrc, setImgFailedSrc] = useState(null);
  const imageSrc = hero.image?.src || '';
  const resolvedImageSrc = resolveMediaUrl(imageSrc);
  const imgFailed = imgFailedSrc !== null && imgFailedSrc === imageSrc;

  // Scroll hint animates the main container; needs Hero section ref for bounds
  useScrollHint({ heroRef: heroSectionRef });

  const handlePhrasesChange = (raw) => {
    const next = raw
      .split('|')
      .map((phrase) => phrase.trim())
      .filter(Boolean);
    updateContent('hero.subtitlePhrases', next.length > 0 ? next : ['']);
  };

  return (
    <section id="hero" tabIndex={-1} ref={heroSectionRef}>
      <div className="container hero-grid">
        <div className="hero-content" ref={heroContentRef}>
          <EditableText
            as="p"
            path="hero.eyebrow"
            className="hero-eyebrow"
            data-reveal
          />
          <EditableText
            as="h1"
            path="hero.title"
            className="hero-title"
            data-reveal
          />
          <h2 className="hero-subtitle" data-reveal>
            {isEditing ? (
              <EditableText
                as="span"
                value={phrases.join(' | ')}
                onChange={handlePhrasesChange}
                placeholder="Phrase one | Phrase two"
                aria-label="Hero rotating phrases, separated by |"
                className="hero-phrases-editor"
              />
            ) : (
              <>
                <span className="sr-only">{phrases.join(' ')}</span>
                <span id="typewriter" aria-hidden="true">{typewriterText}</span>
                <span className="typewriter-caret" aria-hidden="true">|</span>
              </>
            )}
          </h2>
          <p className="hero-desc" data-reveal>
            <EditableText
              as="span"
              path="hero.descriptionFull"
              multiline
              className="hero-desc--full"
              placeholder="Hero description (desktop)"
            />
            <EditableText
              as="span"
              path="hero.descriptionShort"
              multiline
              className="hero-desc--short"
              placeholder="Hero description (mobile)"
            />
          </p>

          <div className="hero-tech" data-reveal aria-label="Core technologies">
            {hero.techChips.map((tech, index) => (
              <EditableText
                key={index}
                as="span"
                path={`hero.techChips.${index}`}
                className="skill-tag"
              />
            ))}
          </div>

          <div className="hero-cta" data-reveal>
            <a
              href="#projects"
              className="btn hero-cta__work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              <EditableText
                as="span"
                path="hero.cta.workDesktop"
                className="hero-cta__label-desktop"
              />
              <EditableText
                as="span"
                path="hero.cta.workMobile"
                className="hero-cta__label-mobile"
              />
            </a>
            <a
              href="#contact"
              className="btn btn-fill hero-cta__contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              <EditableText
                as="span"
                path="hero.cta.contact"
              />
              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
            <EditableLink
              path="site.resumeUrl"
              className="btn hero-cta__cv"
              showEditButton={false}
              download
              title="Download CV (click the icon in Edit Mode to change the link)"
            >
              <i className="fas fa-download" aria-hidden="true"></i>
              <EditableText as="span" path="hero.cta.cv" />
            </EditableLink>
          </div>

          <div className="hero-socials" data-reveal aria-label="Social links">
            <EditableLink
              path="site.links.github"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              aria-label="GitHub profile"
              showEditButton={false}
            >
              <i className="fab fa-github" aria-hidden="true"></i>
            </EditableLink>
            <EditableLink
              path="site.links.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              aria-label="LinkedIn profile"
              showEditButton={false}
            >
              <i className="fab fa-linkedin-in" aria-hidden="true"></i>
            </EditableLink>
            <a
              href={`mailto:${site.email}`}
              className="hero-social-btn"
              aria-label={`Send email to ${site.email}`}
            >
              <i className="fas fa-envelope" aria-hidden="true"></i>
            </a>
          </div>

          <button
            type="button"
            className="hero-scroll-hint"
            data-reveal
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll to About section"
          >
            <i className="fas fa-chevron-down" aria-hidden="true"></i>
          </button>
        </div>

        {!imgFailed && (
          <div className="hero-image-wrapper" ref={heroImageRef}>
            <PixelReveal className="hero-image-simple" replayKey={resolvedImageSrc}>
              <EditableImage
                path="hero.image.src"
                src={imageSrc}
                alt={hero.image?.alt || site.name}
                className="hero-img-clean"
                onError={() => setImgFailedSrc(imageSrc)}
              />
            </PixelReveal>
            <div className="hero-status" data-reveal>
              <span className="hero-status__dot" aria-hidden="true" />
              <EditableText as="span" path="site.status" />
            </div>
          </div>
        )}

        <div className="hero-marquee">
          <CodeDivider />
          <TechMarquee />
        </div>
      </div>
    </section>
  );
}
