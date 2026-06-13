import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

const Probe = () => {
  const { t, language } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="sign-in">{t('nav.signIn')}</span>
      <span data-testid="missing">{t('does.not.exist')}</span>
    </div>
  );
};

describe('LanguageContext', () => {
  it('renders English by default and resolves a known key', () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('EN');
    expect(screen.getByTestId('sign-in')).toHaveTextContent('Sign In');
  });

  it('returns the key itself when a translation is missing', () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>
    );

    expect(screen.getByTestId('missing')).toHaveTextContent('does.not.exist');
  });
});
