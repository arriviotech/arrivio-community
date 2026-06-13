import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, LayoutDashboard, Users, Dumbbell, Ticket, Zap, UserCircle, LogOut, Sun, Moon, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import arrivioLogo from '../../assets/white logo.png';

// eslint-disable-next-line react-refresh/only-export-components
export const NAV_ITEMS = [
  { labelKey: 'nav.home',      path: '/',           icon: Home },
  { labelKey: 'nav.community', path: '/community',  icon: Users },
  { labelKey: 'nav.clubs',     path: '/clubs',      icon: Dumbbell },
  { labelKey: 'nav.events',    path: '/events',     icon: Ticket },
  { labelKey: 'nav.daily',     path: '/daily',      icon: Zap },
  { labelKey: 'nav.dashboard', path: '/dashboard',  icon: LayoutDashboard },
  { labelKey: 'nav.account',   path: '/account',    icon: UserCircle },
];

/* ─── Desktop left sidebar (hidden on mobile) ──────────────────────── */
const SideNav = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { t, language, languages, setLanguage } = useLanguage();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const cycleLanguage = () => {
    const index = languages.findIndex((l) => l.code === language);
    setLanguage(languages[(index + 1) % languages.length].code);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      /* hidden on mobile, visible md+ */
      className="hidden md:flex fixed left-0 top-0 h-screen z-50 flex-col flex-shrink-0"
      style={{
        background: isDark ? 'rgba(10,10,10,0.97)' : 'rgba(250,250,248,0.97)',
        borderRight: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
      }}>

      <div className="w-full h-full flex flex-col overflow-hidden relative">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 pt-7 pb-6 flex-shrink-0">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <img src={arrivioLogo} alt="Arrivio Logo" className="w-9 h-9 rounded-[10px] flex-shrink-0 object-contain" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-8 }} transition={{ duration:0.15 }}
                className="font-black text-lg tracking-tighter whitespace-nowrap overflow-hidden" style={{ color: 'var(--text-primary)' }}>
                ARRIVIO
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map(({ labelKey, path, icon: Icon }) => {
          const active = location.pathname === path;
          const label = t(labelKey);
          return (
            <Link key={labelKey} to={path}
              className="flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-200 group relative"
              style={{ background: active ? 'var(--accent)' : 'transparent', color: active ? 'var(--accent-text)' : 'var(--text-muted)' }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.background='var(--bg-card)'; e.currentTarget.style.color='var(--text-primary)'; }}}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-muted)'; }}}>
              <Icon size={20} className="flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity:0, x:-6 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-6 }} transition={{ duration:0.15 }}
                    className="font-semibold text-sm whitespace-nowrap overflow-hidden">{label}</motion.span>
                )}
              </AnimatePresence>
              {collapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50"
                  style={{ background:'var(--bg-surface)', border:'1px solid var(--border)', color:'var(--text-primary)', boxShadow:'0 4px 16px rgba(0,0,0,0.15)' }}>
                  {label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-2 pb-6 pt-4 space-y-1 flex-shrink-0" style={{ borderTop:'1px solid var(--border)' }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl overflow-hidden" style={{ background:'var(--bg-card)' }}>
          <img src={user?.avatar || 'https://i.pravatar.cc/150?img=10'} alt={user?.name} className="w-8 h-8 rounded-full flex-shrink-0" style={{ border:'2px solid var(--accent)' }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity:0, x:-6 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-6 }} transition={{ duration:0.15 }} className="flex-1 min-w-0 overflow-hidden">
                <p className="text-xs font-black truncate" style={{ color:'var(--text-primary)' }}>{user?.name}</p>
                <p className="text-[10px] truncate" style={{ color:'var(--text-muted)' }}>{t('nav.residentRole')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={toggleTheme} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all" style={{ color:'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.background='var(--bg-card)'; e.currentTarget.style.color='var(--text-primary)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-muted)'; }}>
          {isDark ? <Sun size={18} className="flex-shrink-0" /> : <Moon size={18} className="flex-shrink-0" />}
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="text-sm font-semibold whitespace-nowrap">
                {isDark ? t('common.lightMode') : t('common.darkMode')}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button onClick={cycleLanguage} data-testid="language-toggle" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all" style={{ color:'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.background='var(--bg-card)'; e.currentTarget.style.color='var(--text-primary)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-muted)'; }}
          aria-label={`Switch language (current: ${language})`}>
          <Globe size={18} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="text-sm font-semibold whitespace-nowrap flex items-center gap-2">
                <span>{t('common.language')}</span>
                <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded-full" style={{ background:'var(--accent-soft)', color:'var(--accent)' }}>{language}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all" style={{ color:'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.background='rgba(239,68,68,0.08)'; e.currentTarget.style.color='#ef4444'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-muted)'; }}>
          <LogOut size={18} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="text-sm font-semibold whitespace-nowrap">{t('nav.logOut')}</motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
      </div>

      <button onClick={() => setCollapsed(v => !v)}
        className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-[60] transition-all duration-300 hover:scale-110 cursor-pointer"
        style={{ 
          background: 'var(--bg-card)', 
          border: '1.5px solid var(--border-strong)', 
          color: 'var(--text-primary)', 
          boxShadow: '0 4px 16px rgba(0,0,0,0.25)' 
        }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </motion.aside>
  );
};

export default SideNav;
