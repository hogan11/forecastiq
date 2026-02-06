'use client';

import { createContext, useContext, ReactNode } from 'react';
import { User, Market, Vote } from '@/types';

// Mock data for development
const mockUser: User = {
  id: '1',
  email: 'ceo@company.com',
  name: 'John CEO',
  role: 'ceo',
  reputationScore: 95,
  accuracyScore: 82,
  createdAt: new Date('2025-01-01'),
};

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const login = (email: string) => {
    // In production, this would handle OAuth flow
    console.log('Login with:', email);
  };

  const logout = () => {
    console.log('Logout');
  };

  return (
    <AppContext.Provider
      value={{
        user: mockUser,
        isAuthenticated: true,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  return context;
}
