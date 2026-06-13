import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { isSupabaseConfigured } from '../supabase/client';
import {
  getCurrentSession,
  onAuthStateChange,
  signInWithPassword,
  signUpWithPassword,
  signOut as supabaseSignOut,
} from '../supabase/services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginPrompt, setLoginPrompt] = useState('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Hydrate from Supabase on mount when configured, and stay in sync with auth changes.
  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;

    let cancelled = false;
    getCurrentSession()
      .then((sessionUser) => {
        if (!cancelled && sessionUser) {
          setUser(sessionUser);
        }
      })
      .catch((err) => console.warn('[auth] session restore failed', err));

    const unsubscribe = onAuthStateChange((nextUser) => {
      if (!cancelled) {
        setUser(nextUser);
      }
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  // Mock login — used by LoginModal until real-auth UI lands. When Supabase is
  // configured, prefer loginWithPassword instead.
  const login = useCallback((userData) => {
    setUser({
      name: userData.name || 'Alex',
      email: userData.email,
      avatar: userData.avatar || 'https://i.pravatar.cc/150?img=11',
      role: userData.role || 'member',
    });
    setLoginPrompt('');
    setIsLoginModalOpen(false);
    setIsSuccessModalOpen(true);
    setTimeout(() => setIsSuccessModalOpen(false), 2000);
  }, []);

  // Real password login — works only when VITE_SUPABASE_* env vars are set.
  const loginWithPassword = useCallback(async ({ email, password }) => {
    const nextUser = await signInWithPassword({ email, password });
    if (nextUser) {
      setUser(nextUser);
      setLoginPrompt('');
      setIsLoginModalOpen(false);
      setIsSuccessModalOpen(true);
      setTimeout(() => setIsSuccessModalOpen(false), 2000);
    }
    return nextUser;
  }, []);

  const registerWithPassword = useCallback(async ({ email, password, name }) => {
    const nextUser = await signUpWithPassword({ email, password, name });
    if (nextUser) setUser(nextUser);
    return nextUser;
  }, []);

  const adminLogin = useCallback((email) => {
    setUser({
      name: 'Admin',
      email: email,
      avatar: 'https://i.pravatar.cc/150?img=11',
      role: 'admin',
    });
    setIsSuccessModalOpen(true);
    setTimeout(() => setIsSuccessModalOpen(false), 2000);
  }, []);

  const logout = useCallback(async () => {
    if (isSupabaseConfigured) {
      try {
        await supabaseSignOut();
      } catch (err) {
        console.warn('[auth] signOut failed', err);
      }
    }
    setUser(null);
  }, []);

  const updateUser = useCallback((updatedData) => {
    setUser((prevUser) => ({ ...prevUser, ...updatedData }));
  }, []);

  const openLoginModal = useCallback((promptMessage = '') => {
    setLoginPrompt(typeof promptMessage === 'string' ? promptMessage : '');
    setIsLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
    setLoginPrompt('');
  }, []);

  const requireAuth = useCallback(
    (action, promptMessage = '') => {
      if (user) {
        action();
      } else {
        openLoginModal(promptMessage);
      }
    },
    [user, openLoginModal]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithPassword,
        registerWithPassword,
        adminLogin,
        logout,
        updateUser,
        isLoginModalOpen,
        loginPrompt,
        openLoginModal,
        closeLoginModal,
        requireAuth,
        isSuccessModalOpen,
        isSupabaseConfigured,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
