import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { pageTitle } from '../utils/seo';

const NotFound = () => (
  <div
    className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
  >
    <Helmet>
      <title>{pageTitle('Not Found')}</title>
    </Helmet>
    <p className="text-xs font-bold uppercase tracking-[0.22em] mb-4" style={{ color: 'var(--accent)' }}>
      404 — Not Found
    </p>
    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">Page not found.</h1>
    <p className="text-sm max-w-md mb-8" style={{ color: 'var(--text-muted)' }}>
      The page you're looking for doesn't exist or has moved.
    </p>
    <Link
      to="/"
      className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.18em]"
      style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
    >
      Back to Home
    </Link>
  </div>
);

export default NotFound;
