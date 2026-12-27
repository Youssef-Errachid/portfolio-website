import { FaCode } from 'react-icons/fa6';
import './CodeDivider.css';

/**
 * Decorative code divider shown above the tech marquee.
 * Two mirrored gradient lines fade out from the central code icon.
 */
export default function CodeDivider({ className = '', ...rest }) {
  return (
    <div
      className={`code-divider ${className}`.trim()}
      role="presentation"
      aria-hidden="true"
      {...rest}
    >
      <span className="code-divider__line code-divider__line--left" />
      <FaCode className="code-divider__icon" aria-hidden="true" />
      <span className="code-divider__line code-divider__line--right" />
    </div>
  );
}
