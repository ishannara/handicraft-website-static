import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import EastIcon from "@mui/icons-material/East";

import homeDecor from "../assets/images/handicraft-home-decor.jpg";
import woodenCraft from "../assets/images/wooden-craft.jpg";
import woodenBag from "../assets/images/wooden-bag.jpg";

import CategoryTabs from "../muiComponent/CustomTabPanel";

const categoryItems = [
  {
    heading: "FOR YOUR SPACE",
    title: "Home Decor",
    description: "Object with a story",
    image: homeDecor,
  },
  {
    heading: "MADE BY HAND",
    title: "Wooden Craft",
    description: "Warm, tactile keepsakes",
    image: woodenCraft,
  },
  {
    heading: "CARRY THE CRAFT",
    title: "Wooden Bag",
    description: "Texture for every day",
    image: woodenBag,
  },
];

const Categories = () => {
  return (
    <>
      <Box sx={{ p: 3, bgcolor: "#F7F3E8" }}>
        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {categoryItems.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  cursor: "pointer",
                  bgcolor: "#FFFFF9",
                  border: "1px solid #E8E8DF",
                  boxShadow: "0 4px 15px rgba(0, 57, 42, 0.08)",
                  transition: "transform 0.35s ease, box-shadow 0.35s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 12px 25px rgba(0, 57, 42, 0.18)",
                    "& .card-image": {
                      transform: "scale(1.06)",
                    },
                    "& .arrow-btn": {
                      opacity: 1,
                      transform: "translateY(0)",
                    },
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5 }, height: "100%" }}>
                  <Box
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: 2,
                    }}
                  >
                    <Box
                      component="img"
                      className="card-image"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: "100%",
                        height: { xs: 200, sm: 220 },
                        display: "block",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                    />

                    <IconButton
                      type="button"
                      className="arrow-btn"
                      aria-label={`Explore ${item.title}`}
                      sx={{
                        position: "absolute",
                        bottom: 14,
                        right: 14,
                        width: 40,
                        height: 40,
                        bgcolor: "#00392A",
                        color: "#FFFFFF",
                        opacity: { xs: 1, md: 0 },
                        transform: {
                          xs: "translateY(0)",
                          md: "translateY(10px)",
                        },
                        transition:
                          "opacity 0.3s ease, transform 0.3s ease, background-color 0.3s ease, color 0.3s ease",
                        "&:hover": {
                          bgcolor: "#FFFFFF",
                          color: "#00392A",
                        },
                      }}
                    >
                      <EastIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      mt: 2,
                      fontWeight: 600,
                      letterSpacing: 1.2,
                      textTransform: "uppercase",
                      color: "#9C6B28",
                    }}
                  >
                    {item.heading}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "serif",
                      mt: 1.5,
                      fontWeight: 600,
                      color: "#00392A",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mt: 2,
                      color: "#6E6D68",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container sx={{ mt: { xs: 6, sm: 10 } }}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 1,
              px: { xs: 1, sm: 2 },
            }}
          >
            <Typography
              sx={{
                fontFamily: "sans-serif",
                letterSpacing: 1.5,
                color: "#9C6B28",
                fontSize: { xs: 12, sm: 14 },
                ml: { xs: 0, sm: 2 },
              }}
            >
              A LITTLE SOMETHING SPECIAL
            </Typography>

            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "serif",
                  fontWeight: 600,
                  color: "#00392A",
                  fontSize: { xs: "2.2rem", sm: "3rem", md: "3.75rem" },
                  lineHeight: 1.15,
                }}
              >
                Our{" "}
                <Box
                  component="span"
                  sx={{ color: "#9C6B28", fontFamily: "inherit" }}
                >
                  Favourites
                </Box>
              </Typography>

              <Button
                variant="outlined"
                endIcon={<EastIcon />}
                sx={{
                  alignSelf: { xs: "flex-start", sm: "center" },
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 10,
                  px: 3,
                  py: 1.2,
                  borderColor: "#69B7A2",
                  bgcolor: "#F5EFE4",
                  color: "#035640",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 16px rgba(0, 57, 42, 0.2)",
                    borderColor: "#010303",
                    bgcolor: "#00392A",
                    color: "#FFFFFF",
                  },
                }}
              >
                View all pieces
              </Button>
            </Box>
          </Box>
        </Grid>
      </Box>

      <Box>
        {/* <BasicTabs /> */}
        <CategoryTabs />
      </Box>
    </>
  );
};

export default Categories;
