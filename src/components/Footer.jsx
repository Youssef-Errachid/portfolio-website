/**
 * Footer with social links and dynamic year.
 * On mobile (<=1024px) the side rails are hidden, so footer shows all socials.
 */
import { CONTACT_INFO } from '../constants/contact';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-socials">
        <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="fab fa-github"></i>
        </a>
        <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href={CONTACT_INFO.x} target="_blank" rel="noopener noreferrer" aria-label="X">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
        <a href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <i className="fab fa-youtube"></i>
        </a>
      </div>
      <p>Designed &amp; Built with passion by Youssef Errachid.</p>
      <p style={{ marginTop: '5px', opacity: 0.6 }}>
        &copy; <span id="year">{year}</span> All rights reserved.
      </p>
    </footer>
  );
}
