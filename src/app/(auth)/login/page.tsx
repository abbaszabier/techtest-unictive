"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { useState } from "react";
import { useUserStore } from "@/lib/store";

const loginSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type FormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { setUser } = useUserStore((state) => state);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setUser(data.name, data.email);
        router.push("/");
      }
    } catch (error) {
      console.log(error);
      setServerError("Login gagal. Coba lagi.");
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          p: 4,
          backdropFilter: "blur(10px)",
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          width: "100%",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #007fc7, #0153c8)",
          },
        }}
      >
        {/* Header Section */}
        <Box textAlign="center" mb={2}>
          <Avatar
            sx={{
              mx: "auto",
              mb: 2,
              bgcolor: "primary.main",
              width: 60,
              height: 60,
              boxShadow: "0 0 0 2px rgba(102, 126, 234, 0.1)",
            }}
            src="/logo-unictive.jpeg"
          >
            icon
          </Avatar>
          <Typography
            variant="h4"
            component="h1"
            fontWeight="600"
            color="text.primary"
            gutterBottom
          >
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Login to continue to your account
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Name Field */}
          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            variant="outlined"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover fieldset": {
                  borderColor: "primary.main",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "primary.main",
                  boxShadow: "0 0 0 2px rgba(102, 126, 234, 0.1)",
                },
              },
            }}
          />

          {/* Email Field */}
          <TextField
            fullWidth
            margin="normal"
            label="Email Address"
            type="email"
            variant="outlined"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover fieldset": {
                  borderColor: "primary.main",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "primary.main",
                  boxShadow: "0 0 0 2px rgba(102, 126, 234, 0.1)",
                },
              },
            }}
          />

          {/* Password Field */}
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            variant="outlined"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover fieldset": {
                  borderColor: "primary.main",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "primary.main",
                  boxShadow: "0 0 0 2px rgba(102, 126, 234, 0.1)",
                },
              },
            }}
          />

          {/* Server Error */}
          {serverError && (
            <Alert
              severity="error"
              sx={{
                mb: 2,
                borderRadius: 2,
                "& .MuiAlert-message": {
                  fontSize: "0.875rem",
                },
              }}
            >
              {serverError}
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            loading={isLoading}
            disabled={isLoading}
            sx={{
              mt: 2,
              mb: 3,
              py: 1,
              borderRadius: 2,
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: "600",
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
              transition: "all 0.3s ease",
            }}
          >
            {isLoading ? "Loading..." : "Login"}
          </Button>

          {/* Divider */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Box sx={{ flex: 1, height: "1px", bgcolor: "grey.300" }} />
            <Typography variant="body2" sx={{ px: 2, color: "text.secondary" }}>
              Or continue with
            </Typography>
            <Box sx={{ flex: 1, height: "1px", bgcolor: "grey.300" }} />
          </Box>

          {/* Social Login */}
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
            >
              Google
            </Button>
          </Box>
        </form>
      </Box>
    </Container>
  );
}
