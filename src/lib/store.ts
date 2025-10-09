import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  name: string;
  email: string;
  setUser: (name: string, email: string) => void;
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
      setUser: (name, email) => set({ name, email }),
      clearUser: () => set({ name: "", email: "" }),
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
