import {
  Box,
  Typography,
  CardMedia,
  CircularProgress,
  Chip,
  Rating,
  Card,
  CardContent,
  Divider,
  Stack,
  Avatar,
  Paper,
  Container,
  Button,
} from "@mui/material";
import {
  LocalShipping,
  Inventory,
  AssignmentReturn,
  Security,
  ArrowBack,
} from "@mui/icons-material";
import Link from "next/link";

interface ProductDetail {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  brand: string;
  category: string;
  stock: number;
  tags: string[];
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  images: string[];
  thumbnail: string;
}

export default async function ProductDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: ProductDetail = await res.json();

  if (!product) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box>
        {/* Breadcrumb */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <Link href="/" passHref>
              <Button
                startIcon={<ArrowBack />}
                variant="outlined"
                size="small"
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  minWidth: "auto",
                }}
              >
                Back
              </Button>
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              {product.category} • {product.brand}
            </Typography>
          </Box>
        </Box>

        <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={4}>
          {/* Product Images */}
          <Box sx={{ width: { xs: "100%", md: "50%" } }}>
            <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
              <CardMedia
                component="img"
                image={product.images[0]}
                alt={product.title}
                sx={{
                  height: 400,
                  objectFit: "cover",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />
            </Card>
          </Box>

          {/* Product Info */}
          <Box sx={{ width: { xs: "100%", md: "50%" } }}>
            <Box>
              {/* Title and Rating */}
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {product.title}
              </Typography>

              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Rating value={product.rating} precision={0.1} readOnly />
                <Typography variant="body2" color="text.secondary">
                  ({product.rating})
                </Typography>
                <Chip
                  label={product.availabilityStatus}
                  color={product.stock > 0 ? "success" : "error"}
                  size="small"
                />
              </Box>

              {/* Price */}
              <Box mb={2}>
                <Box display="flex" alignItems="center" gap={2} mb={1}>
                  <Typography variant="h4" color="primary" fontWeight="bold">
                    ${discountedPrice.toFixed(2)}
                  </Typography>
                  {product.discountPercentage > 0 && (
                    <>
                      <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{ textDecoration: "line-through" }}
                      >
                        ${product.price.toFixed(2)}
                      </Typography>
                      <Chip
                        label={`${product.discountPercentage}% OFF`}
                        color="error"
                        size="small"
                      />
                    </>
                  )}
                </Box>
              </Box>

              {/* Description */}
              <Typography variant="body1" color="text.secondary" paragraph>
                {product.description}
              </Typography>

              {/* Tags */}
              <Box mb={2}>
                {product.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    variant="outlined"
                    size="small"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>

              {/* Key Features */}
              <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
                <Stack direction="column" spacing={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <LocalShipping fontSize="small" color="action" />
                    <Typography variant="body2">
                      {product.shippingInformation}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Inventory fontSize="small" color="action" />
                    <Typography variant="body2">
                      {product.stock} units in stock
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <AssignmentReturn fontSize="small" color="action" />
                    <Typography variant="body2">
                      {product.returnPolicy}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Security fontSize="small" color="action" />
                    <Typography variant="body2">
                      {product.warrantyInformation}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Box>
          </Box>
        </Box>

        {/* Product Details */}
        <Box mt={3}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Product Details
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={2}>
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography variant="body2" color="text.secondary">
                    SKU
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {product.sku}
                  </Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography variant="body2" color="text.secondary">
                    Brand
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {product.brand}
                  </Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography variant="body2" color="text.secondary">
                    Weight
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {product.weight} kg
                  </Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography variant="body2" color="text.secondary">
                    Dimensions
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {product.dimensions.width} × {product.dimensions.height} ×{" "}
                    {product.dimensions.depth} cm
                  </Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography variant="body2" color="text.secondary">
                    Min. Order
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {product.minimumOrderQuantity} units
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Reviews Section */}
        <Box mt={6}>
          <Typography variant="h5" gutterBottom>
            Customer Reviews
          </Typography>
          <Divider sx={{ mb: 3 }} />

          {product.reviews.length > 0 ? (
            <Stack spacing={3}>
              {product.reviews.map((review, index) => (
                <Card key={index} variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Box display="flex" alignItems="flex-start" gap={2}>
                      <Avatar sx={{ bgcolor: "primary.main" }}>
                        {review.reviewerName.charAt(0)}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Box
                          display="flex"
                          flexDirection={{ xs: "column", sm: "row" }}
                          justifyContent="space-between"
                          alignItems={{ xs: "flex-start", sm: "center" }}
                          mb={1}
                        >
                          <Box>
                            <Typography variant="subtitle1" fontWeight="medium">
                              {review.reviewerName}
                            </Typography>
                            <Rating
                              value={review.rating}
                              size="small"
                              readOnly
                            />
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            mt={{ xs: 1, sm: 0 }}
                          >
                            {new Date(review.date).toLocaleDateString()}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {review.comment}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">No reviews yet.</Typography>
          )}
        </Box>
      </Box>
    </Container>
  );
}
