import { useState, useEffect } from 'react';
import Background from './components/Background';
import WebglParticleSystem from './components/WebglParticleSystem';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import { Projects } from './features/github/components';
import { ProfileSwitcher } from './features/profile-switcher';
import { NetworkSection } from './features/network/components';
import { HackerRankProvider } from './features/hackerrank/HackerRankProvider';
import { StackOverflowProvider } from './features/stackoverflow/StackOverflowProvider';
import { DockerHubProvider } from './features/dockerhub/DockerHubProvider';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { useSectionRestore } from './hooks/useSectionRestore';
import {
  AdminToolbar,
  EditModeIndicator,
  EditableLink,
  EditableText,
  usePortfolioContent,
} from './features/admin';

/**
 * Root application component.
 * Wires together all sections preserving the exact original layout.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('#hero');
  const { content } = usePortfolioContent();
  const site = content.site;
  const railLinks = [
    { key: 'x', label: 'X', icon: 'fab fa-x-twitter' },
    { key: 'instagram', label: 'Instagram', icon: 'fab fa-instagram' },
    { key: 'youtube', label: 'YouTube', icon: 'fab fa-youtube' },
    { key: 'facebook', label: 'Facebook', icon: 'fab fa-facebook-f' },
    { key: 'whatsapp', label: 'WhatsApp', icon: 'fab fa-whatsapp' },
  ];

  // Section-based scroll restoration (must be called early)
  useSectionRestore({ activeSection });

  // Track active section for header highlighting
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Track footer visibility to hide side rails when footer is in view
  useEffect(() => {
    const footer = document.querySelector('footer.site-footer');
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle('footer-visible', entry.isIntersecting);
      },
      { rootMargin: '0px 0px -100px 0px' }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <Background />
      <WebglParticleSystem />
      <Header activeSection={activeSection} />

      {/* Side Rails: Social icons (left) + Vertical email (right) */}
      <nav className="social-rail" aria-label="Social links">
        <ul>
          {railLinks.map((link) => (
            <li key={link.key}>
              <EditableLink
                path={`site.links.${link.key}`}
                href={site.links[link.key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                showEditButton={false}
              >
                <i className={link.icon}></i>
              </EditableLink>
            </li>
          ))}
        </ul>
      </nav>

      <aside className="email-rail" aria-label="Email contact">
        <a href={`mailto:${site.email}`}>
          <EditableText as="span" path="site.email" />
        </a>
      </aside>

      <main className="container">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <HackerRankProvider>
          <StackOverflowProvider>
            <DockerHubProvider>
              <ProfileSwitcher />
            </DockerHubProvider>
          </StackOverflowProvider>
        </HackerRankProvider>
        <NetworkSection />
        <Contact />
      </main>
      <Footer />
      <EditModeIndicator />
      <AdminToolbar />
    </>
  );
}
