import React, { createContext, useState, useContext, useEffect } from 'react';
import { currentUser } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Vérifier le localStorage au montage
  useEffect(() => {
    const storedUser = localStorage.getItem('dansons_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    // On simule un login avec des données dynamiques
    const loggedUser = { ...currentUser, ...userData };
    setUser(loggedUser);
    localStorage.setItem('dansons_user', JSON.stringify(loggedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dansons_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
