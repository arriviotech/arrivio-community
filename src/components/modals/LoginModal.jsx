import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const LoginModal = () => {
  const { isLoginModalOpen, closeLoginModal, login, loginPrompt, user, isSuccessModalOpen } = useAuth();
  const { isDark } = useTheme();

  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || (!name && isSignUp)) return;

    // Simulate login
    login({
      name: isSignUp ? name : (email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1) || 'Member'),
      email: email,
    });
    
    // Reset form
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <>
      <AnimatePresence>
        {isLoginModalOpen && (
        <motion.div
          key="login-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLoginModal}
          className="fixed inset-0 z-[500] backdrop-blur-md"
          style={{ background: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(245,245,240,0.8)' }}
        />
      )}
      </AnimatePresence>

      <AnimatePresence>
      {isLoginModalOpen && (
        <motion.div
           key="login-modal"
           initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[501] w-full max-w-[420px] p-8 md:p-10 rounded-[32px] md:rounded-[40px] shadow-2xl border"
            style={{
              background: 'var(--bg-surface)',
              borderColor: 'var(--border)',
            }}
          >
            <button
              onClick={closeLoginModal}
              className="absolute top-6 right-6 p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <X size={20} />
            </button>

            <div className="mb-8">
              {loginPrompt ? (
                <div className="mb-4 flex items-start gap-3 rounded-2xl border p-4"
                  style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                  <div className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }}>
                    <ShieldAlert size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      Members-only action
                    </p>
                    <p className="text-xs font-medium leading-relaxed mt-1" style={{ color: 'var(--text-muted)' }}>
                      {typeof loginPrompt === 'string' ? loginPrompt : ''}
                    </p>
                  </div>
                </div>
              ) : null}
              <h2 className="text-3xl font-black tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
                {isSignUp ? 'Join Arrivio.' : 'Welcome back.'}
              </h2>
              <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {isSignUp ? 'Create your account to connect' : 'Sign in to access your community'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence>
                {isSignUp && (
                  <motion.div
                    key="signup-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="relative"
                  >
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"><User size={18} style={{ color: 'var(--text-primary)' }}/></div>
                    <input
                      type="text"
                      required={isSignUp}
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all text-sm font-medium"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"><Mail size={18} style={{ color: 'var(--text-primary)' }}/></div>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all text-sm font-medium"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                />
              </div>

              <div className="relative mb-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"><Lock size={18} style={{ color: 'var(--text-primary)' }}/></div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all text-sm font-medium"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 rounded-xl font-bold tracking-wide transition-all mt-4"
                style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </motion.button>
            </form>

            <div className="mt-8 text-center flex flex-col items-center gap-4">
              <p className="text-sm cursor-pointer" style={{ color: 'var(--text-muted)' }} onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                <span className="font-semibold transition-colors hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
                  {isSignUp ? 'Sign in' : 'Create one'}
                </span>
              </p>
              <button 
                onClick={() => {
                  closeLoginModal();
                  window.location.href = '/admin/login';
                }}
                className="text-xs font-medium uppercase tracking-wider hover:underline"
                style={{ color: 'var(--text-muted)' }}
              >
                Admin
              </button>
            </div>
          </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence>
      {isSuccessModalOpen && user && (
        <motion.div
           key="success-modal"
           initial={{ opacity: 0, scale: 0.9, y: 30 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.9, y: 10 }}
           className="fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-[600] flex items-center gap-3 px-5 py-3.5 rounded-full shadow-2xl border"
           style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          <div className="w-8 h-8 rounded-full flex justify-center items-center" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
            <CheckCircle2 size={16} />
          </div>
          <div className="flex flex-col pr-4">
            <span className="text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>Welcome back, {user?.name.split(' ')[0]}!</span>
            <span className="text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>Signed in successfully</span>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
};

export default LoginModal;
