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

  // Value that ensures isCheckingAuth never falsely redirects a logged-in user
  const value = {
    user,
    isAuthenticated: !!user,
    isCheckingAuth,
    login,
    register,
    googleLogin,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

// Safe getter — never throws if context is null (e.g., during SSR or SSR fallback)
export function useAuthSafe() {
  const auth = useAuth();
  return {
    user: auth?.user ?? null,
    isAuthenticated: auth?.isAuthenticated ?? false,
    isCheckingAuth: auth?.isCheckingAuth ?? true,
    login: auth?.login ?? (() => {}),
    register: auth?.register ?? (() => {}),
    googleLogin: auth?.googleLogin ?? (() => {}),
    logout: auth?.logout ?? (() => {}),
  };
}
