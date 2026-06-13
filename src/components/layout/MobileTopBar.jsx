import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, UserCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import arrivioLogo from '../../assets/white logo.png';

/* Slim top bar for mobile logged-in view - shows logo + avatar only */
const MobileTopBar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header
      className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3"
      style={{
        background: isDark ? 'rgba(10,10,10,0.97)' : 'rgba(252,252,250,0.97)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 font-black text-xl tracking-tighter" style={{ color: 'var(--text-primary)' }}>
        <img src={arrivioLogo} alt="Arrivio Logo" className="w-7 h-7 rounded-[8px] object-contain" />
        <span>ARRIVIO</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <button
          onClick={() => navigate('/account')}
          className="w-9 h-9 rounded-full overflow-hidden"
          style={{ border: '2px solid var(--accent)' }}>
          <img src={user?.avatar || 'https://i.pravatar.cc/150?img=10'} alt={user?.name} className="w-full h-full object-cover" />
        </button>
      </div>
    </header>
  );
};

export default MobileTopBar;
