import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  name: string;
  email: string;
  loginType: string;
  setUser: (name: string, email: string, loginType: string) => void;
  clearUser: () => void;
}

interface ThemeState {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: "",
      email: "",
      loginType: "",
      setUser: (name, email, loginType) => set({ name, email, loginType }),
      clearUser: () => set({ name: "", email: "", loginType: "" }),
    }),
    { name: "user-storage" }
  )
);

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: "theme-storage" }
  )
);
