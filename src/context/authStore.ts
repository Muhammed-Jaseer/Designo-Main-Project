import { create } from 'zustand';
import { User } from 'firebase/auth';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isDevMode: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setDevMode: (devMode: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isDevMode: false,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ isLoading: loading }),
  setDevMode: (devMode) => set({ isDevMode: devMode }),
}));