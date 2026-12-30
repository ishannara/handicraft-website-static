import { Box, Grid, Link, Stack, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#003a19",
        color: "#ffffff",
        py: 6,
        px: { xs: 3, md: 8 },
      }}
    >
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
            Royal Handicraft
          </Typography>
          <Typography variant="body2" sx={{ color: "#d9e6dd", maxWidth: 420 }}>
            Discover beautifully handcrafted products made with skill,
            tradition, and care.
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>
            Quick Links
          </Typography>
          <Stack spacing={1}>
            <Link href="#" color="inherit" underline="hover">
              Home
            </Link>
            <Link href="#" color="inherit" underline="hover">
              About Us
            </Link>
            <Link href="#" color="inherit" underline="hover">
              Products
            </Link>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>
            Contact
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2">
              Email: info@royalhandicraft.com
            </Typography>
            <Typography variant="body2">Phone: +91 98765 43210</Typography>
          </Stack>
        </Grid>
      </Grid>

      <Box
        sx={{
          borderTop: "1px solid rgba(255, 255, 255, 0.2)",
          mt: 3,
          pt: 2,
          //   py: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} Royal Handicraft. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
