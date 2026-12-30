import React from "react";
import { Grid, Typography, Box, CssBaseline, Button } from "@mui/material";

import handicraft_ele from "../assets/images/made_hande_elephant.png";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";

// import homeDecor from "../assets/images/handicraft-home-decor.jpg";
// import woodenCraft from "../assets/images/wooden-craft.jpg";
// import woodenBag from "../assets/images/wooden-bag.jpg";

// import EastIcon from "@mui/icons-material/East";

function Home() {
  const features = [
    {
      title: "Small-batch craft",
      description: "Made in limited runs",
    },
    {
      title: "Natural materials",
      description: "Chosen with care",
    },
    {
      title: "Thoughtful fulfillment",
      description: "From studio to door",
    },
    {
      title: "Fair to makers",
      description: "Built on respect",
    },
  ];

  // const categoryItems = [
  //   {
  //     heading: "FOR YOUR SPACE",
  //     title: "Home Decor",
  //     description: "Object with a story",
  //     image: homeDecor,
  //   },
  //   {
  //     heading: "MADE BY HAND",
  //     title: "Wooden Craft",
  //     description: "Warm, tactile keepsakes",
  //     image: woodenCraft,
  //   },
  //   {
  //     heading: "CARRY THE CRAFT",
  //     title: "Wooden Bag",
  //     description: "Texture for every day",
  //     image: woodenBag,
  //   },
  // ];

  return (
    <>
      {/* Browser ka default 8px margin/gap hatane ke liye */}
      <CssBaseline />
      {/* First section */}
      <Box
        sx={{
          bgcolor: "#FFFFF9",
          minHeight: "90vh", // Poori screen cover karne ke liye
          // px: 8,
          mt: 3,
          px: { xs: 3, md: 9 },
          display: "flex",
          alignItems: "center",
        }}
      >
        <Grid container spacing={3} sx={{ width: "100%" }}>
          {/* Left main texts Section */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 2,
                  color: "#9C6B28",
                  mb: 1,
                }}
              >
                THE NEW SEASON EDIT
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "serif",
                  color: "#00392A",
                  fontWeight: 600,
                  fontSize: { xs: 44, sm: 64, md: 82, lg: 90 },
                  lineHeight: 1.1,
                  mb: -1,
                }}
              >
                Made by hand.
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "serif",
                  color: "#9C6B28",
                  fontWeight: 600,
                  fontSize: { xs: 44, sm: 64, md: 82, lg: 90 },
                  lineHeight: 1.2,
                }}
              >
                Meant to be kept.
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontFamily: "serif",
                  mt: 2,
                  fontSize: 18,
                  width: "60%",
                }}
              >
                Discover thoughtfully made pieces that bring warmth, character,
                and a little more meaning to everyday spaces.
              </Typography>

              {/*  Button Sections*/}
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon fontSize="small" />}
                sx={{
                  mt: 3,
                  mb: 3,
                  width: "fit-content",
                  px: 3.5,
                  py: 1.2,
                  color: "#fff",
                  bgcolor: "#033225",
                  borderRadius: 20,
                  textTransform: "none",
                  fontSize: "15px",
                  fontWeight: 500,
                  boxShadow: "none",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    bgcolor: "#00513b",
                    boxShadow: "0 8px 20px rgba(0, 57, 42, 0.25)",
                  },
                }}
              >
                Explore the collection
              </Button>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  my: 8,
                  width: "58%",
                  alignItems: "center",
                }}
              >
                <VolunteerActivismIcon sx={{ color: "#9C6B28" }} />
                <span style={{ fontSize: 15 }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </span>
              </Box>
            </Box>
          </Grid>

          {/* Right image Section */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src={handicraft_ele}
                alt="Handcrafted Decorative Elephant"
                style={{
                  height: 450,
                  width: "100%",
                  maxWidth: 400,
                  borderRadius: 25,
                  objectFit: "cover",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "scale(1.01) translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 15px 30px rgba(0, 57, 42, 0.20)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>
      {/* third section Items and horizental */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Box
            sx={{
              mt: 5,
              p: 2,
              bgcolor: "#ffffcd",
              borderRadius: 2,
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            {features.map((item) => (
              <Box key={item.title}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "#00392A",
                    fontFamily: "sans-serif",
                    fontSize: 18,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    color: "#9C6B28",
                    fontSize: 14,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
      {/* forth texts section */}
      <Grid container spacing={2}>
        <Grid size={12}>
          <Box
            sx={{
              mt: 7,
              mb: 5,
              maxWidth: 560,
              mx: "auto",
              px: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                color: "#9C6B28",
                letterSpacing: 1,
              }}
            >
              Explore our categories
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontSize: 40,
                fontWeight: 600,
                fontFamily: "Georgia, serif",
                color: "#00392A",
                lineHeight: 1.2,
              }}
            >
              Find your kind of{" "}
              <Box
                component="span"
                sx={{
                  color: "#9C6B28",
                  fontStyle: "italic",
                }}
              >
                beautiful
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: 15,
                color: "#666666",
                lineHeight: 1.7,
                minWidth: 700,
                // maxWidth:900,
              }}
            >
              Choose a collection of pieces made to bring warmth and character
              into your everyday.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default Home;
