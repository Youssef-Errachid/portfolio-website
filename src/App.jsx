import { useState, useEffect } from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import { Projects } from './features/github/components';
import { ProfileSwitcher } from './features/profile-switcher';
import { NetworkSection } from './features/network/components';
import Terminal from './features/terminal/Terminal.jsx';
import { HackerRankProvider } from './features/hackerrank/HackerRankProvider';
import { StackOverflowProvider } from './features/stackoverflow/StackOverflowProvider';
import { DockerHubProvider } from './features/dockerhub/DockerHubProvider';
import { GithubProvider } from './features/github/GithubProvider';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { CONTACT_INFO } from './constants/contact';
import { useSectionRestore } from './hooks/useSectionRestore';

/**
 * Root application component.
 * Wires together all sections preserving the exact original layout.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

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
      <Header activeSection={activeSection} />
      
      {/* Side Rails: Social icons (left) + Vertical email (right) */}
      <nav className="social-rail" aria-label="Social links">
        <ul>
          <li>
            <a href={CONTACT_INFO.x} target="_blank" rel="noopener noreferrer" aria-label="X">
              <i className="fab fa-x-twitter"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
          </li>
        </ul>
      </nav>
      
      <aside className="email-rail" aria-label="Email contact">
        <a href="mailto:youssefErrachid91@gmail.com">youssefErrachid91@gmail.com</a>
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
        <GithubProvider>
          <Terminal />
        </GithubProvider>
        <Contact />
      </main>
      <Footer />
    </>
  );
}