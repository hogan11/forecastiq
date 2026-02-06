'use client';

import { create } from 'zustand';
import { User, Market, Vote, A3Report } from '@/types';

// Auth Store
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

// Market Store
interface MarketState {
  markets: Market[];
  currentMarket: Market | null;
  isLoading: boolean;
  setMarkets: (markets: Market[]) => void;
  setCurrentMarket: (market: Market | null) => void;
  addMarket: (market: Market) => void;
  updateMarket: (id: string, updates: Partial<Market>) => void;
  removeMarket: (id: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  markets: [],
  currentMarket: null,
  isLoading: false,
  setMarkets: (markets) => set({ markets }),
  setCurrentMarket: (currentMarket) => set({ currentMarket }),
  addMarket: (market) => set((state) => ({ markets: [market, ...state.markets] })),
  updateMarket: (id, updates) =>
    set((state) => ({
      markets: state.markets.map((m) => (m.id === id ? { ...m, ...updates } : m)),
      currentMarket:
        state.currentMarket?.id === id
          ? { ...state.currentMarket, ...updates }
          : state.currentMarket,
    })),
  removeMarket: (id) =>
    set((state) => ({
      markets: state.markets.filter((m) => m.id !== id),
      currentMarket: state.currentMarket?.id === id ? null : state.currentMarket,
    })),
  setLoading: (isLoading) => set({ isLoading }),
}));

// Voting Store
interface VotingState {
  hasVoted: boolean;
  currentVote: Vote | null;
  timeRemaining: number;
  isVotingOpen: boolean;
  setHasVoted: (voted: boolean) => void;
  setCurrentVote: (vote: Vote | null) => void;
  setTimeRemaining: (time: number) => void;
  setVotingOpen: (open: boolean) => void;
  reset: () => void;
}

export const useVotingStore = create<VotingState>((set) => ({
  hasVoted: false,
  currentVote: null,
  timeRemaining: 0,
  isVotingOpen: false,
  setHasVoted: (hasVoted) => set({ hasVoted }),
  setCurrentVote: (currentVote) => set({ currentVote }),
  setTimeRemaining: (timeRemaining) => set({ timeRemaining }),
  setVotingOpen: (isVotingOpen) => set({ isVotingOpen }),
  reset: () => set({ hasVoted: false, currentVote: null, timeRemaining: 0, isVotingOpen: false }),
}));

// UI Store
interface UIState {
  sidebarOpen: boolean;
  activeModal: string | null;
  notifications: Notification[];
  setSidebarOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
}

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  activeModal: null,
  notifications: [],
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
  addNotification: (notification) =>
    set((state) => ({ notifications: [...state.notifications, notification] })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
