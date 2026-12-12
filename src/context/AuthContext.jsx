import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin, logoutAdmin, getAdminMe } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const handleExpiredSession = () => {
      if (isMounted) setUser(null);
    };
    try {
      localStorage.removeItem('portfolio_admin_token');
      localStorage.removeItem('portfolio_admin_user');
    } catch (error) {
      console.warn('[Auth] Legacy browser session storage could not be cleared:', error.message);
    }
    window.addEventListener('portfolio:auth-expired', handleExpiredSession);

    getAdminMe()
      .then((res) => {
        if (isMounted && res.data.success) setUser(res.data.user);
      })
      .catch(() => {
        if (isMounted) setUser(null);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
      window.removeEventListener('portfolio:auth-expired', handleExpiredSession);
    };
  }, []);

  const login = async (username, password) => {
    try {
      const res = await loginAdmin({ username, password });
      if (res.data.success && res.data.user) {
        setUser(res.data.user);
        return { success: true };
      }
      return { success: false, message: res.data.message || 'Login failed' };
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Invalid username or password.';
      return { success: false, message: msg };
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      await logoutAdmin();
    } catch (error) {
      console.warn('[Auth] Server logout could not be confirmed:', error.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
