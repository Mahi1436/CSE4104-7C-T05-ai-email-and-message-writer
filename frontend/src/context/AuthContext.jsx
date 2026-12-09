import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginUser, logoutUser, registerUser } from '../api/authApi';
import { setUnauthorizedHandler } from '../api/axios';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => storage.getToken());
  const [user, setUser] = useState(() => storage.getUser());

  const saveSession = useCallback((newToken, newUser) => {
    storage.setToken(newToken);
    storage.setUser(newUser);
    setToken(newToken);
    setUser(newUser);
  }, []);

  const clearSession = useCallback(() => {
    storage.clear();
    setToken(null);
    setUser(null);
  }, []);

  // If any API call returns 401, the session has expired.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      toast.error('Your session has expired. Please log in again.', { id: 'session-expired' });
      navigate('/login', { replace: true });
    });
    return () => setUnauthorizedHandler(null);
  }, [clearSession, navigate]);

  const login = useCallback(
    async (email, password) => {
      const data = await loginUser({ email: email.trim().toLowerCase(), password });
      saveSession(data.token, data.user);
      return data.user;
    },
    [saveSession],
  );

  const register = useCallback(
    async ({ fullName, email, password }) => {
      const data = await registerUser({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
      });
      saveSession(data.token, data.user);
      return data.user;
    },
    [saveSession],
  );

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      /* the token is removed below anyway */
    }
    clearSession();
    toast.success('You have been logged out.');
    navigate('/', { replace: true });
  }, [clearSession, navigate]);

  const updateUser = useCallback((changes) => {
    setUser((current) => {
      const next = { ...current, ...changes };
      storage.setUser(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateUser,
    }),
    [user, token, login, register, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
