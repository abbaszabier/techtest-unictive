import React from "react";
import type { Metadata } from "next";
import { Box } from "@mui/material";
import Header from "@/components/header";

export const metadata: Metadata = {
  title: "Home",
};

export default async function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Header />
      {children}
    </Box>
  );
}
