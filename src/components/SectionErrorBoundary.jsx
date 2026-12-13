/**
 * SectionErrorBoundary — Graceful fallback for section-level errors.
 * Prevents a single broken section from crashing the entire page.
 */
import React from 'react';

export default class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[SectionErrorBoundary] Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const { fallback, children: _children } = this.props;
      if (fallback) return fallback;
      return (
        <section className="error-fallback" style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-dark)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
            Unable to load this section.
          </p>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <pre style={{ marginTop: '16px', color: '#ff5555', fontSize: '12px', textAlign: 'left', overflow: 'auto' }}>
              {this.state.error.toString()}
            </pre>
          )}
        </section>
      );
    }
    return this.props.children;
  }
}