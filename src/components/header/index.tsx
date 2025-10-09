"use client";

import React, { useEffect, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  CircularProgress,
  IconButton,
  Switch,
  Toolbar,
  Typography,
} from "@mui/material";
import { Logout } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useThemeStore, useUserStore } from "@/lib/store";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { name, clearUser, loginType, setUser } = useUserStore(
    (state) => state
  );
  const { darkMode, toggleDarkMode } = useThemeStore((state) => state);
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      const { name, email } = session.user;
      if (name && email) {
        setUser(name, email, "google");
        router.push("/");
      }
    }
  }, [session, setUser, router]);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      if (loginType === "google") {
        await signOut({ redirect: false });
      } else {
        await fetch("/api/logout", { method: "POST" });
      }
      router.push("/login");
      clearUser();
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: darkMode ? "background" : "white",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: darkMode ? "white" : "black",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 32,
              height: 32,
              fontSize: "0.875rem",
              boxShadow: "0 0 0 1px rgba(102, 126, 234, 0.1)",
            }}
            src="/logo-unictive.jpeg"
          >
            U
          </Avatar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: "bold",
            }}
          >
            Unictive Shop
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Switch checked={darkMode} onChange={toggleDarkMode} />

          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 32,
              height: 32,
              fontSize: "0.875rem",
            }}
          >
            {name?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Hi, {name}
          </Typography>
          <IconButton
            onClick={handleLogout}
            sx={{
              color: "error.main",
              "&:hover": { bgcolor: "error.light", color: "white" },
            }}
          >
            {isLoading ? <CircularProgress size={"20px"} /> : <Logout />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
