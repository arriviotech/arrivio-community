import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, Users, Dumbbell, Ticket, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

/* Five core tabs for mobile - Account is accessible from the sidebar/profile, keeping bottom bar tight */
const TABS = [
  { labelKey: 'nav.home',      path: '/',          icon: Home },
  { labelKey: 'nav.community', path: '/community', icon: Users },
  { labelKey: 'nav.clubs',     path: '/clubs',     icon: Dumbbell },
  { labelKey: 'nav.events',    path: '/events',    icon: Ticket },
  { labelKey: 'nav.daily',     path: '/daily',     icon: Zap },
  { labelKey: 'nav.dashboard', path: '/dashboard', icon: LayoutDashboard },
];

const BottomNav = () => {
  const location = useLocation();
  const { isDark } = useTheme();
  const { t } = useLanguage();

  return (
    /* visible only on mobile (< md), hidden on desktop where sidebar is shown */
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center"
      style={{
        background: isDark ? 'rgba(10,10,10,0.97)' : 'rgba(252,252,250,0.97)',
        borderTop: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}>
      {TABS.map(({ labelKey, path, icon: Icon }) => {
        const active = location.pathname === path;
        return (
          <Link key={labelKey} to={path}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all"
            style={{ color: active ? 'var(--accent)' : 'var(--text-subtle)' }}>
            <div
              className="flex items-center justify-center w-9 h-9 rounded-2xl transition-all duration-200"
              style={{ background: active ? 'var(--accent)' + '1a' : 'transparent' }}>
              <Icon size={21} strokeWidth={active ? 2.5 : 1.75} />
            </div>
            <span className="text-[9px] font-bold tracking-wide uppercase">{t(labelKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
