import { useState, useRef, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import { CONTACT_INFO } from '../constants/contact';

/**
 * Contact section with Netlify form.
 * Preserves data-netlify, netlify-honeypot, form-name hidden input,
 * and original form status feedback logic.
 */
export default function Contact() {
  const [status, setStatus] = useState({ msg: '', type: '' });
  const [submitting, setSubmitting] = useState(false);
  const [btnText, setBtnText] = useState(null); // null = default
  const resetTimeoutRef = useRef(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const contactRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setBtnText('Sending...');

    const formData = new FormData(e.target);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      if (!response.ok) throw new Error('Form submission failed');
      setStatus({ msg: 'Thank you! Your message has been sent successfully.', type: 'success' });
      e.target.reset();
    } catch {
      setStatus({
        msg: 'Oops! Something went wrong. Please try again or contact me directly.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
      setBtnText(null);
      // Clear any existing timeout before setting a new one
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
      resetTimeoutRef.current = setTimeout(() => {
        setStatus({ msg: '', type: '' });
      }, 5000);
    }
  };

  const contactItems = [
    {
      icon: 'fab fa-whatsapp',
      text: CONTACT_INFO.phoneDisplay,
      href: CONTACT_INFO.whatsapp,
      external: true,
    },
    {
      icon: 'fas fa-phone',
      text: CONTACT_INFO.phoneDisplay,
      href: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: 'far fa-envelope',
      text: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: 'fab fa-linkedin-in',
      text: 'linkedin.com/in/youssef-errachid',
      href: CONTACT_INFO.linkedin,
      external: true,
    },
    {
      icon: 'fab fa-github',
      text: 'github.com/Youssef-Errachid',
      href: CONTACT_INFO.github,
      external: true,
    },
    {
      icon: 'fas fa-location-dot',
      text: 'Khenifra, Morocco',
      href: null,
    },
  ];

  const availabilityItems = [
    'Monday – Friday: 9h – 18h',
    'Saturday: 10h – 14h',
    'Response time: within 24h',
  ];

  return (
    <section id="contact" tabIndex={-1} ref={contactRef}>
      {/* Centered Header */}
      <div className="contact-header" data-reveal>
        <p className="contact-label">
          07. What&apos;s Next?
        </p>
        <h2 className="contact-title">Need more information?</h2>
      </div>

      {/* Two-column Grid */}
      <div className="contact-grid" data-reveal>
        {/* LEFT COLUMN - Info */}
        <div className="contact-info">
          {/* Send me a message */}
          <div className="contact-info-block">
            <h3 className="contact-info-heading">
              Send me a message
              <i className="fa-regular fa-envelope-open" aria-hidden="true"></i>
            </h3>
            <p className="contact-info-text">
              For any question, project or collaboration, feel free to reach out using the form, or contact me directly.
            </p>
            <p className="contact-info-note">
              For quick replies, WhatsApp is the fastest way to reach me.
            </p>
          </div>

          {/* Contact List */}
          <div className="contact-info-block">
            <ul className="contact-list">
              {contactItems.map((item, index) => (
                <li key={index} className="contact-list-item">
                  <i className={item.icon} aria-hidden="true"></i>
                  <span className="contact-list-text">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability */}
          <div className="contact-info-block">
            <h3 className="contact-info-heading">Availability</h3>
            <ul className="contact-availability">
              {availabilityItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN - Form */}
        <div className="contact-form-wrapper" data-reveal>
          <form
            id="contact-form"
            className="contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            action="/"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don&apos;t fill this out:
                <input name="bot-field" />
              </label>
            </p>

            <div className="form-group">
              <label htmlFor="firstName" className="form-label">
                First name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter your first name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">
                Last name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter your last name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Enter your message"
                required
                className="form-input form-textarea"
              />
            </div>

            <button
              type="submit"
              className="btn btn-fill submit-btn"
              disabled={submitting}
            >
              {btnText || 'Send'}
            </button>

            {status.msg && (
              <div className={`form-status ${status.type}`} id="form-status" data-reveal>
                {status.msg}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}