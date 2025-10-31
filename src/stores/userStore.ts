import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  phoneNumber?: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
}

interface UserActions {
  setUser: (user: User) => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

type UserStore = UserState & UserActions;

// Dummy user data for development
const DUMMY_USER: User = {
  id: "user-123",
  name: "Sara Zamani",
  email: "sara.szamani@gmail.com",
  phoneNumber: "+971 50 123 4567",
};

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set) => ({
        // Initial state with dummy user
        user: DUMMY_USER,
        isAuthenticated: true,

        // Actions
        setUser: (user: User) =>
          set({ user, isAuthenticated: true }, false, "setUser"),

        logout: () =>
          set({ user: null, isAuthenticated: false }, false, "logout"),

        updateProfile: (updates: Partial<User>) =>
          set(
            (state) => ({
              user: state.user ? { ...state.user, ...updates } : null,
            }),
            false,
            "updateProfile"
          ),
      }),
      {
        name: "broker-user-storage",
        storage: createJSONStorage(() => AsyncStorage),
      }
    ),
    { name: "user-store" }
  )
);
