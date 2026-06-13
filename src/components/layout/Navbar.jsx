import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguageToggle from './LanguageToggle';
import arrivioLogo from '../../assets/white logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { user, openLoginModal, logout } = useAuth();
  const { t } = useLanguage();

  useEffect(() => {
    // Passive listener so scroll isn't blocked, and the setIsScrolled call
    // already short-circuits in React when the boolean is unchanged.
    const fn = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const links = [
    { labelKey: 'nav.home', path: '/' },
    { labelKey: 'nav.community', path: '/community' },
    { labelKey: 'nav.clubs', path: '/clubs' },
    { labelKey: 'nav.events', path: '/events' },
    { labelKey: 'nav.daily', path: '/daily' },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300"
        style={{
          paddingTop: isScrolled ? '10px' : '16px',
          paddingBottom: isScrolled ? '10px' : '16px',
          background: isScrolled
            ? (isDark ? 'rgba(0,0,0,0.92)' : 'rgba(245,245,240,0.95)')
            : 'transparent',
          borderBottom: isScrolled
            ? (isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)')
            : '1px solid transparent',
          boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
        }}
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}
      >
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tighter cursor-pointer hover:scale-105 transition-transform" style={{ color: 'var(--text-primary)' }}>
            <img src={arrivioLogo} alt="Arrivio Logo" className="w-8 h-8 rounded-[10px] object-contain" />
            <span>ARRIVIO</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.labelKey} to={l.path}
                className="text-sm font-semibold tracking-wide cursor-pointer relative group transition-colors"
                style={{ color: location.pathname === l.path ? 'var(--accent)' : 'var(--text-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={e => e.currentTarget.style.color = location.pathname === l.path ? 'var(--accent)' : 'var(--text-muted)'}
              >
                {t(l.labelKey)}
                <span className="absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--accent)', width: location.pathname === l.path ? '100%' : '0%' }} />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-strong)', color: 'var(--accent)' }}
              aria-label={t('common.toggleTheme')}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {user ? (
              <button onClick={logout}
                className="px-6 py-2.5 text-[10px] font-black tracking-[0.25em] uppercase rounded-full transition-all duration-300 cursor-pointer"
                style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1.5px solid var(--border-strong)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              >
                {t('nav.logOut')}
              </button>
            ) : (
              <button onClick={openLoginModal}
                className="px-6 py-2.5 text-[10px] font-black tracking-[0.25em] uppercase rounded-full transition-all duration-300 cursor-pointer"
                style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1.5px solid var(--border-strong)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              >
                {t('nav.login')}
              </button>
            )}
          </div>

          <div className="flex md:hidden items-center gap-3">
            <LanguageToggle size="sm" />
            <button onClick={toggleTheme} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-strong)', color: 'var(--accent)' }} aria-label={t('common.toggleTheme')}>
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button className="z-50 relative cursor-pointer p-2 rounded-full transition-colors" style={{ color: 'var(--text-primary)' }} onClick={() => setMobileOpen(!mobileOpen)} aria-label={t('common.toggleMenu')}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 backdrop-blur-md z-40 flex flex-col justify-center items-center" style={{ background: isDark ? 'rgba(0,0,0,0.95)' : 'rgba(245,245,240,0.97)' }}>
            <div className="flex flex-col gap-8 text-center">
              {links.map((l) => (
                <Link key={l.labelKey} to={l.path} onClick={() => setMobileOpen(false)}
                  className="text-4xl font-bold tracking-tighter transition-colors"
                  style={{ color: location.pathname === l.path ? 'var(--accent)' : 'var(--text-primary)' }}>
                  {t(l.labelKey)}
                </Link>
              ))}
              {user ? (
                <button onClick={() => { logout(); setMobileOpen(false); }} className="mt-4 px-8 py-3 rounded-full text-lg font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>{t('nav.logOut')}</button>
              ) : (
                <button onClick={() => { openLoginModal(); setMobileOpen(false); }} className="mt-4 px-8 py-3 rounded-full text-lg font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>{t('nav.login')}</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
