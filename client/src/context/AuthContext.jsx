import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => setUser(null)).finally(() => setCheckingSession(false));
  }, []);

  async function signIn(values) {
    const { data } = await api.post('/auth/login', values);
    setUser(data.user);
    return data.user;
  }

  async function signUp(values) {
    const { data } = await api.post('/auth/signup', values);
    setUser(data.user);
    return data.user;
  }

  // async function signOut() {
  //   await api.post('/auth/logout');
  //   setUser(null);
  // }

  async function signOut() {
  await api.post('/auth/logout', {});
  setUser(null);
}

  return <AuthContext.Provider value={{ user, setUser, checkingSession, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
