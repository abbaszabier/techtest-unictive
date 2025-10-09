"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Chip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Favorite, Share, TrendingUp } from "@mui/icons-material";
import Slider from "react-slick";

interface Product {
  id: number;
  category: string;
  rating: number;
  title: string;
  discountPercentage: number;
  description: string;
  price: number;
  images: string[];
  thumbnail: string;
}

export default function HomePage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          mb: 6,
          background: "linear-gradient(90deg, #007fc7, #0153c8)",
          borderRadius: 3,
          py: 6,
          px: 3,
          color: "white",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 2,
          }}
        >
          Welcome to Unictive Shop
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
          Discover amazing products just for you
        </Typography>
        <Button
          variant="contained"
          sx={{
            bgcolor: "white",
            color: "primary.main",
            px: 4,
            py: 1,
            borderRadius: 2,
            fontWeight: "bold",
            "&:hover": {
              bgcolor: "grey.100",
              transform: "translateY(-2px)",
              transition: "all 0.3s ease",
            },
          }}
        >
          Start Shopping
        </Button>
      </Box>

      {/* Trending Products Slider */}
      <Box mb={6}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <TrendingUp sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h5" fontWeight="bold">
            Trending Now
          </Typography>
        </Box>

        <Slider
          dots
          infinite
          speed={500}
          slidesToShow={4}
          slidesToScroll={1}
          autoplay
          lazyLoad="ondemand"
          responsive={[
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 3,
              },
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 2,
              },
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
              },
            },
          ]}
        >
          {products.slice(0, 8).map((p) => (
            <Box key={p.id} px={1}>
              <Card
                onClick={() => router.push(`/${p.id}`)}
                sx={{
                  cursor: "pointer",
                  borderRadius: 3,
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={p.thumbnail}
                    alt={p.title}
                    sx={{
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  />
                  <Chip
                    label={`${p.discountPercentage} % OFF`}
                    color="error"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      fontWeight: "bold",
                    }}
                  />
                </Box>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" noWrap>
                    {p.title}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 1,
                    }}
                  >
                    <Typography variant="h6" color="primary" fontWeight="bold">
                      ${p.price}
                    </Typography>
                    <Box>
                      <IconButton size="small">
                        <Favorite />
                      </IconButton>
                      <IconButton size="small">
                        <Share />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Slider>
      </Box>

      {/* All Products Grid */}
      <Box>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          All Products
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          {products.map((product) => (
            <Card
              key={product.id}
              onClick={() => router.push(`/${product.id}`)}
              sx={{
                cursor: "pointer",
                borderRadius: 3,
                overflow: "hidden",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 16px rgba(0,0,0,0.12)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={product.thumbnail}
                alt={product.title}
                sx={{
                  objectFit: "cover",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />
              <CardContent sx={{ p: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" noWrap mb={1}>
                  {product.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    mb: 2,
                    height: "40px",
                  }}
                >
                  {product.description}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h6" color="primary" fontWeight="bold">
                    ${product.price}
                  </Typography>
                  <Chip
                    label={product.category}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: "medium" }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 2,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    ⭐ {product.rating}
                  </Typography>
                  <Typography variant="body2" color="success.main">
                    In Stock
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
