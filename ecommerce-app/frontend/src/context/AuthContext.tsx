import { createContext, type ReactNode, useState, useEffect } from 'react';
import { setAuthToken } from '../api/api';

interface AuthContextType {
  user: { token: string; role: 'admin' | 'customer' } | null;
  loginUser: (token: string, role: 'admin' | 'customer') => void;
  logoutUser: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loginUser: () => {},
  logoutUser: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ token: string; role: 'admin' | 'customer' } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role') as 'admin' | 'customer' | null;
    if (token && role) {
      setUser({ token, role });
      setAuthToken(token);
    }
  }, []);

  const loginUser = (token: string, role: 'admin' | 'customer') => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    setUser({ token, role });
    setAuthToken(token);
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
    setAuthToken(null);
  };

  return <AuthContext.Provider value={{ user, loginUser, logoutUser }}>{children}</AuthContext.Provider>;
};
