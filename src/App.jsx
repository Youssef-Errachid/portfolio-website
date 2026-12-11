import { useState, useEffect } from 'react';
import { useReveal } from './hooks/useReveal';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Root application component.
 * Wires together all sections preserving the exact original layout.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Global scroll-reveal (runs once on mount)
  useReveal();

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

  return (
    <>
      <Background />
      <Header activeSection={activeSection} />
      
      {/* Side Rails: Social icons (left) + Vertical email (right) */}
      <nav className="social-rail" aria-label="Social links">
        <ul>
          <li>
            <a href="https://x.com/yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="X">
              <i className="fab fa-x-twitter"></i>
            </a>
          </li>
          <li>
            <a href="https://instagram.com/yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </li>
          <li>
            <a href="https://youtube.com/@yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </li>
          <li>
            <a href="https://facebook.com/yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
          </li>
          <li>
            <a href="https://wa.me/212780769587" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}