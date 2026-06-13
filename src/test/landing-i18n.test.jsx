import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import WhySection from '../components/landing/WhySection';

const LanguageSwitcher = ({ to }) => {
  const { setLanguage } = useLanguage();
  return (
    <button type="button" onClick={() => setLanguage(to)} data-testid={`switch-${to}`}>
      switch
    </button>
  );
};

// BelongingCard renders title on both card faces (front + flip-back), so each
// feature title appears twice. Use getAllByText and assert at least one match.
const expectVisible = (text) => expect(screen.getAllByText(text).length).toBeGreaterThan(0);

describe('Landing WhySection i18n', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders English copy by default', () => {
    render(
      <LanguageProvider>
        <WhySection />
      </LanguageProvider>
    );

    expectVisible('Why Arrivio');
    expectVisible('Real communities');
    expectVisible('Events that matter');
  });

  it('switches to German copy when language is DE', () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher to="DE" />
        <WhySection />
      </LanguageProvider>
    );

    act(() => {
      screen.getByTestId('switch-DE').click();
    });

    expectVisible('Warum Arrivio');
    expectVisible('Echte Communities');
    expectVisible('Events, die zählen');
  });
});
