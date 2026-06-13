import { supabase, isSupabaseConfigured } from '../client';

const requireClient = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
};

const sessionToUser = (session) => {
  if (!session?.user) return null;
  const { id, email, user_metadata } = session.user;
  return {
    id,
    email,
    name: user_metadata?.name || user_metadata?.full_name || email?.split('@')[0],
    avatar: user_metadata?.avatar_url || `https://i.pravatar.cc/150?u=${id}`,
    role: user_metadata?.role || 'member',
  };
};

export const getCurrentSession = async () => {
  const client = requireClient();
  const { data, error } = await client.auth.getSession();
  if (error) throw error;
  return sessionToUser(data.session);
};

export const signInWithPassword = async ({ email, password }) => {
  const client = requireClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return sessionToUser(data.session);
};

export const signUpWithPassword = async ({ email, password, name }) => {
  const client = requireClient();
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw error;
  return sessionToUser(data.session);
};

export const signOut = async () => {
  const client = requireClient();
  const { error } = await client.auth.signOut();
  if (error) throw error;
};

export const onAuthStateChange = (callback) => {
  const client = requireClient();
  const { data } = client.auth.onAuthStateChange((_event, session) => {
    callback(sessionToUser(session));
  });
  return () => data.subscription?.unsubscribe();
};
