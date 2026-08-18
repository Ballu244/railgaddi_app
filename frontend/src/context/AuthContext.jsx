import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';
import LoginSuccessModal from '../components/common/LoginSuccessModal';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    try {
      const res = await authApi.getMe();
      if (res.success && res.data) {
        setUser(res.data);
      }
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    if (res.success) {
      setUser(res.data);
      setShowLoginSuccess(true);
    }
    return res;
  };

  const register = async (userData) => {
    const res = await authApi.register(userData);
    if (res.success) {
      setUser(res.data);
      setShowLoginSuccess(true);
    }
    return res;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (e) {}
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkUserLoggedIn }}>
      {children}
      <LoginSuccessModal
        isOpen={showLoginSuccess}
        onClose={() => setShowLoginSuccess(false)}
        userName={user?.name || 'Traveller'}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
