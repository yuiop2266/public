import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';

interface AdditionalUserInfo {
  name?: string;
  role?: 'admin' | 'user' | 'guest';
}

export type ExtendedUser = FirebaseUser & AdditionalUserInfo;

interface AuthStore {
  userInfo: ExtendedUser | null;
  isLoggedIn: boolean;
  setUser: (user: ExtendedUser | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  userInfo: null,
  isLoggedIn: false,

  setUser: (user) => {
    set({
      userInfo: user,
      isLoggedIn: !!user,
    });
  },

  logout: () => {
    set({ userInfo: null, isLoggedIn: false });
  },
}));
