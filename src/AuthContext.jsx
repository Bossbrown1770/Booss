import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminAccess, setAdminAccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Optionally verify token with backend to ensure it's still valid
      setIsAuthenticated(true);
    }
    const admin = localStorage.getItem('admin_access');
    if (admin === 'true') {
      setAdminAccess(true);
    }
    setLoading(false);
  }, []);

  const login = (token) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin_access');
    setIsAuthenticated(false);
    setAdminAccess(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminAccess, loading, login, logout, setAdminAccess }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
