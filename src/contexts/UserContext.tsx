"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { UserRole } from '@/types';
import { useRouter } from 'next/navigation';

interface User {
  name: string;
  email: string;
  role: UserRole;
}

interface UserContextType {
  user: User | null | undefined;
  isAuthenticated: boolean;
  loading: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (role: UserRole) => {
    const userData: User = {
      name: `${role} User`,
      email: `${role.toLowerCase().replace(' ', '')}@scalezix.com`,
      role: role,
    };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    router.push('/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  const isAuthenticated = !!user;

  return (
    <UserContext.Provider value={{ user, isAuthenticated, loading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
