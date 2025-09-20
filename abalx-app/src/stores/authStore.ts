import { create } from 'zustand';

type UserProfile = {
  id: string;
  name: string;
  email: string;
  isVendor: boolean;
};

type AuthState = {
  accessToken: string | null;
  profile: UserProfile | null;
  setToken: (token: string | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  profile: null,
  setToken: (token) => set({ accessToken: token }),
  setProfile: (profile) => set({ profile }),
  signOut: () => set({ accessToken: null, profile: null }),
}));

