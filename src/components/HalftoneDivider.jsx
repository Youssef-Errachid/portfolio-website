import './HalftoneDivider.css';

/**
 * Halftone Divider — full-width decorative band of dots that grow then shrink.
 * Pure CSS, no images, no JS. Renders as first child of footer (full-bleed).
 */
export default function HalftoneDivider() {
  return (
    <div
      className="halftone-divider"
      aria-hidden="true"
      role="img"
      aria-label="Decorative halftone pattern"
    >
      {/* 7 rows with increasing then decreasing dot sizes */}
      <div className="halftone-row" style={{ '--r': '0.04', '--o': '0.10' }} />
      <div className="halftone-row" style={{ '--r': '0.17', '--o': '0.16' }} />
      <div className="halftone-row" style={{ '--r': '0.35', '--o': '0.20' }} />
      <div className="halftone-row" style={{ '--r': '0.46', '--o': '0.22' }} />
      <div className="halftone-row" style={{ '--r': '0.35', '--o': '0.20' }} />
      <div className="halftone-row" style={{ '--r': '0.20', '--o': '0.16' }} />
      <div className="halftone-row" style={{ '--r': '0.06', '--o': '0.10' }} />

    </div>
  );
}