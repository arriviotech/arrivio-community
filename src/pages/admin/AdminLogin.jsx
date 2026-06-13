import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { StarsBackground } from '../../components/ui/stars';
import { useTheme } from '../../context/ThemeContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const { isDark } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      adminLogin(email, password);
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Background elements */}
      <StarsBackground
        style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: isDark ? 1 : 0 }}
        className="!bg-transparent transition-opacity duration-700"
        starColor={isDark ? '#ffffff' : '#000000'}
        speed={20}
        factor={0.04}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-transparent via-blue-500/5 to-purple-500/5 blur-3xl pointer-events-none rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[440px] p-10 md:p-12 rounded-[40px] shadow-2xl border backdrop-blur-xl"
        style={{ background: isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)', borderColor: 'var(--border)' }}
      >
        <button 
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Back to home"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="text-center mb-10 mt-4">
          <div className="w-16 h-16 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg" style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}>
            <Shield size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tighter mb-2" style={{ color: 'var(--text-primary)' }}>
            Admin Access
          </h1>
          <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            Secure login for Arrivio administrators
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50">
              <Mail size={18} style={{ color: 'var(--text-primary)' }}/>
            </div>
            <input
              type="email"
              required
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl outline-none transition-all text-sm font-medium"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
              onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
            />
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50">
              <Lock size={18} style={{ color: 'var(--text-primary)' }}/>
            </div>
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl outline-none transition-all text-sm font-medium"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
              onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 rounded-xl font-bold tracking-wide transition-all mt-6 shadow-md"
            style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}
          >
            Authenticate
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
