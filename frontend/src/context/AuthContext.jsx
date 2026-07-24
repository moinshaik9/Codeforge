import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('codeforge_token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      API.get('/auth/me')
        .then(res => setUser(res.data))
        .catch(() => {
          // Token invalid
          setUser(null);
          setToken(null);
          localStorage.removeItem('codeforge_token');
        });
    }
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });
      setUser(res.data.user);
      setToken(res.data.token);
      localStorage.setItem('codeforge_token', res.data.token);
      return { success: true, user: res.data.user };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Invalid email or password';
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password, role) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/register', { username, email, password, role });
      setUser(res.data.user);
      setToken(res.data.token);
      localStorage.setItem('codeforge_token', res.data.token);
      return { success: true, user: res.data.user };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed';
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('codeforge_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
