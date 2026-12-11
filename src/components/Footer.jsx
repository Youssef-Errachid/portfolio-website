/**
 * Footer with social links and dynamic year.
 * On mobile (<=1024px) the side rails are hidden, so footer shows all socials.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-socials">
        <a href="https://github.com/Youssef-Errachid" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://linkedin.com/in/youssef-errachid" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="https://x.com/yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="X">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href="https://instagram.com/yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://youtube.com/@yousseferrachid" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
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
