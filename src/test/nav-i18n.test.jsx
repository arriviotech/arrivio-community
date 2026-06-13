import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import BottomNav from '../components/layout/BottomNav';

const wrap = (ui, route = '/') => (
  <MemoryRouter initialEntries={[route]}>
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>{ui}</LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  </MemoryRouter>
);

const LanguageSwitcher = ({ to }) => {
  const { setLanguage } = useLanguage();
  return (
    <button type="button" onClick={() => setLanguage(to)} data-testid={`switch-${to}`}>
      switch
    </button>
  );
};

describe('BottomNav i18n', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders English nav labels by default', () => {
    render(wrap(<BottomNav />));
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Community')).toBeInTheDocument();
    expect(screen.getByText('Clubs')).toBeInTheDocument();
    expect(screen.getByText('Events')).toBeInTheDocument();
    expect(screen.getByText('Daily')).toBeInTheDocument();
    expect(screen.getByText('Your Activity')).toBeInTheDocument();
  });

  it('renders German nav labels when language is DE', () => {
    render(
      wrap(
        <>
          <LanguageSwitcher to="DE" />
          <BottomNav />
        </>
      )
    );

    act(() => {
      screen.getByTestId('switch-DE').click();
    });

    expect(screen.getByText('Start')).toBeInTheDocument();
    expect(screen.getByText('Deine Aktivität')).toBeInTheDocument();
  });
});
