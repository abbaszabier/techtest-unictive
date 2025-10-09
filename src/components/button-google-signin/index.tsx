"use client";

import { signIn } from "next-auth/react";
import { Button, Box } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

export default function ButtonGoogleSignIn() {
  const handleGoogleLogin = async () => {
    try {
      const result = await signIn("google", { redirect: false });
      if (result?.ok) {
        console.log("Login via Google sukses!");
      } else if (result?.error) {
        console.error("Login via Google gagal:", result.error);
        alert("Login gagal, coba lagi.");
      }
    } catch (err) {
      console.error("Terjadi kesalahan saat login Google:", err);
      alert("Terjadi kesalahan. Silakan coba lagi.");
    }
  };

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        sx={{
          py: 1,
          borderRadius: 2,
          textTransform: "none",
          borderColor: "grey.300",
          color: "text.primary",
          "&:hover": {
            borderColor: "primary.main",
            bgcolor: "rgba(102, 126, 234, 0.04)",
          },
        }}
        onClick={handleGoogleLogin}
      >
        Google
      </Button>
    </Box>
  );
}
