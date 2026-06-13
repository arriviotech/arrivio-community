import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import LanguageToggle from '../components/layout/LanguageToggle';

const CurrentLanguage = () => {
  const { language } = useLanguage();
  return <span data-testid="current-language">{language}</span>;
};

const wrap = (ui) => <LanguageProvider>{ui}</LanguageProvider>;

describe('LanguageToggle', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the current language code', () => {
    render(wrap(<LanguageToggle />));
    expect(screen.getByTestId('language-toggle')).toHaveTextContent('EN');
  });

  it('cycles to the next language on click', () => {
    render(
      wrap(
        <>
          <CurrentLanguage />
          <LanguageToggle />
        </>
      )
    );

    expect(screen.getByTestId('current-language')).toHaveTextContent('EN');
    act(() => {
      screen.getByTestId('language-toggle').click();
    });
    expect(screen.getByTestId('current-language')).toHaveTextContent('DE');
    expect(screen.getByTestId('language-toggle')).toHaveTextContent('DE');

    act(() => {
      screen.getByTestId('language-toggle').click();
    });
    expect(screen.getByTestId('current-language')).toHaveTextContent('EN');
  });
});
