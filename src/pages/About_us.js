import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  CardMedia,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import aboutImage from "../assets/images/handicraft-all_in_one-about_07.jpg";

function About_us() {
  return (
    <Box
      sx={{
        bgcolor: "#F8F7F2",
        py: { xs: 6, sm: 8, md: 12 },
      }}
    >
      <Grid container spacing={2}>
        {/* Left Side - Image */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              position: "relative",
              // width: { xs: "100%", md: "90%" },
              width: "90%",
              mx: "auto",
            }}
          >
            {/* Golden Border */}
            <Box
              sx={{
                position: "absolute",
                top: 15,
                left: 15,
                width: "100%",
                height: "100%",
                border: "1px solid #C8A56B",
                borderRadius: "50% 50% 20px 20px",
              }}
            />

            {/* Image */}
            <CardMedia
              component="img"
              src={aboutImage}
              alt="Royal_Handicraft_Artisan"
              height={600}
              sx={{
                position: "relative",
                borderRadius: "50% 50% 20px 20px",
                display: "block",
                objectFit: "cover",
                transition: "transform 0.6s ease",
                ":hover": {
                  transform: "scale(1.01)",
                },
              }}
            />
          </Box>
        </Grid>

        {/* Right Side - Content */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              mt: 14,
              px: 10,
            }}
          >
            <Typography
              sx={{
                color: "#9C6B28",
                fontSize: { xs: 12, md: 14 },
                fontWeight: 600,
                letterSpacing: 3,
                textTransform: "uppercase",
                mb: 3,
              }}
            >
              The Royal Handicraft Way
            </Typography>

            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: 65,
                fontWeight: 500,
                lineHeight: 1.1,
                color: "#00392A",
                mb: 3,
              }}
            >
              Good things take
              <Box
                component="span"
                sx={{
                  display: "block",
                  color: "#9C6B28",
                  fontStyle: "italic",
                }}
              >
                a little time.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "#6E6D68",
                fontSize: { xs: 15, md: 17 },
                lineHeight: 1.9,
                maxWidth: 520,
                mb: 4,
              }}
            >
              We celebrate the beauty of handmade craftsmanship, traditional
              artistry, and timeless design. Every piece tells a story of
              patience, creativity, and thoughtful details, bringing warmth and
              authenticity into your everyday life.
            </Typography>

            <Button
              endIcon={<ArrowForwardIcon fontSize="medium" />}
              disableElevation
              sx={{
                color: "#00392A",
                backgroundColor: "#FFFFFF",
                border: "1px solid #D8C9AE",
                borderRadius: "999px",
                px: { xs: 2.5, md: 3 },
                py: 1.25,
                textTransform: "none",
                fontSize: 15,
                fontWeight: 600,
                transition: "all 0.25s ease",
                "&:hover": {
                  backgroundColor: "#00392A",
                  color: "#F3D399",
                  borderColor: "#C59B5F",
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 22px rgba(0, 57, 42, 0.25)",
                },
                "&:focus-visible": {
                  outline: "3px solid rgba(200, 165, 107, 0.5)",
                  outlineOffset: 3,
                },
              }}
            >
              Explore Our Craft
            </Button>

            <Typography
              sx={{
                mt: 5,
                mx: 1,
                color: "#6E6D68",
              }}
            >
              We care, {""}
              <span
                style={{
                  color: "#00392A",
                  fontWeight: 600,
                  fontFamily: "serif",
                  fontStyle: "italic",
                }}
              >
                the RH Team
              </span>
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default About_us;
