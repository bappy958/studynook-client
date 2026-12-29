import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    api
      .get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setIsCheckingAuth(false));
  }, []);

  const login = (credentials) => api.post('/auth/login', credentials);
  const register = (data) => api.post('/auth/register', data);
  const googleLogin = (payload) => api.post('/auth/google', payload);
  const logout = () => api.post('/auth/logout').then(() => setUser(null));

  const value = { user, isAuthenticated: !!user, isCheckingAuth, login, register, googleLogin, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
