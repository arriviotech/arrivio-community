import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info?.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
          style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-4" style={{ color: 'var(--accent)' }}>
            Something broke
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-3">An unexpected error occurred.</h1>
          <p className="text-sm max-w-md mb-8" style={{ color: 'var(--text-muted)' }}>
            We logged the failure. Reload the page or head back home to continue.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.18em]"
            style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            Back to Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
