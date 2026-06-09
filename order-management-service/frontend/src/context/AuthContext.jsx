import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ✅ Load user from localStorage on startup
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:5002/api/auth/login', { email, password });
    const userData = res.data;
    setUser(userData);
    // ✅ Save to localStorage so user persists on refresh
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);
    return userData;
  };

  const register = async (userData) => {
    const res = await axios.post('http://localhost:5002/api/auth/register', userData);
    const data = res.data;
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
    localStorage.setItem('token', data.token);
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);