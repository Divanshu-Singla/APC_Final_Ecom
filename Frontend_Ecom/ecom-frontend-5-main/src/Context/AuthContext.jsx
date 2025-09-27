import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext({
  username: null,
  role: null,
  login: (username, role, password) => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(localStorage.getItem('username') || null);
  const [role, setRole] = useState(localStorage.getItem('role') || null);
  const [password, setPassword] = useState(localStorage.getItem('password') || null);

  const login = (newUsername, newRole = 'USER', newPassword = null) => {
    setUsername(newUsername);
    setRole(newRole);
    setPassword(newPassword);
    localStorage.setItem('username', newUsername);
    localStorage.setItem('role', newRole);
    if (newPassword) localStorage.setItem('password', newPassword);
  };

  const logout = () => {
    setUsername(null);
    setRole(null);
    setPassword(null);
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('password');
  };

  const value = useMemo(() => ({ username, role, password, login, logout }), [username, role, password]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);


