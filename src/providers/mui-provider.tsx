"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { SessionProvider } from "next-auth/react";
import React from "react";
import { useThemeStore } from "@/lib/store";

const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#007fc7" },
    background: { default: "#fafafa" },
  },
  shape: { borderRadius: 12 },
});

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#007fc7" },
    background: { default: "#121212" },
  },
  shape: { borderRadius: 12 },
});

export function MuiProvider({ children }: { children: React.ReactNode }) {
  const { darkMode } = useThemeStore((state) => state);

  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <CssBaseline />
        <SessionProvider>{children}</SessionProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
