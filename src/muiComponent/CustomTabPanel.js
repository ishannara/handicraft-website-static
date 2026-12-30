import { useEffect, useRef } from "react";
import {
  useParams,
  // useNavigate,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import {
  Box,
  Tabs,
  Tab,
  Fade,
  Grid,
  IconButton,
  Card,
  CardContent,
  Typography,
  CardMedia,
} from "@mui/material";

import indigoBlueVase from "../assets/images/Indigo-Bloom-Vase_01.jpg";
import carvedSafariSet from "../assets/images/Carved-Safari-Set_02.jpg";
import sundownMarketTote from "../assets/images/Sundown-Market-Tote_03.jpg";
import terracottaStoryPot from "../assets/images/Terracotta-Story-Pot_04.jpg";
import carverLittleElephant from "../assets/images/Carver’s_Little_Elephant_05.jpg";
import cinnamonWovenCarryall from "../assets/images/Cinnamon-Woven-Carryall_06.jpg";

import LocalMallIcon from "@mui/icons-material/LocalMall";
import StarIcon from "@mui/icons-material/Star";

function CustomTabPanel({ children, value, index }) {
  return (
    <div
      role="tabpanel"
      id={`category-tabpanel-${index}`}
      aria-labelledby={`category-tab-${index}`}
      hidden={value !== index}
    >
      {value === index && (
        <Fade in timeout={400}>
          <Box sx={{ pt: 3 }}>{children}</Box>
        </Fade>
      )}
    </div>
  );
}

const categoriesData = [
  {
    id: 1,
    image: indigoBlueVase,
    alt: "Indigo blue handcrafted vase",
    category: "homeDecor",
    mainHeading: "HANDMADE HOME DECOR",
    title: "Indigo Bloom Vase",
    rating: "4.9",
    price: 48,
  },
  {
    id: 2,
    image: carvedSafariSet,
    alt: "Carved wooden safari set",
    category: "woodenCrafts",
    mainHeading: "ARTISAN WOODWORK",
    title: "Carved Safari Set",
    rating: "4.9",
    price: 40,
  },
  {
    id: 3,
    image: sundownMarketTote,
    alt: "Sundown woven market tote",
    category: "homeDecor",
    mainHeading: "WOVEN STORIES",
    title: "Sundown Market Tote",
    rating: "4.8",
    price: 38,
  },
  {
    id: 4,
    image: terracottaStoryPot,
    alt: "Terracotta story pot",
    category: "homeDecor",
    mainHeading: "CLAY & EARTH",
    title: "Terracotta Story Pot",
    rating: "4.5",
    price: 28,
  },
  {
    id: 5,
    image: carverLittleElephant,
    alt: "Carved little elephant",
    category: "woodenCrafts",
    mainHeading: "WOODEN COMPANIONS",
    title: "Carver Little Elephant",
    rating: "4.9",
    price: 58,
  },
  {
    id: 6,
    image: cinnamonWovenCarryall,
    alt: "Cinnamon woven carryall",
    category: "homeDecor",
    mainHeading: "HERITAGE WEAVE",
    title: "Cinnamon Woven Carryall",
    rating: "4.2",
    price: 78,
  },
];

// Tabs ka order
const tabSlugs = ["all", "home-decor", "wooden-craft", "coming-soon"];

// Header menu ka slug -> tab number
const slugToTab = {
  all: 0,
  "home-decor": 1,
  "wooden-craft": 2,
  "traditional-art": 3,
  "gift-items": 3,
  "coming-soon": 3,
};

function ProductGrid({ items }) {
  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              // m: "auto",
              maxWidth: 700,
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: "0 4px 16px rgba(0, 57, 42, 0.08)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 10px 24px rgba(0, 57, 42, 0.14)",
              },
              ":hover img": {
                transform: "scale(1.03)",
              },
            }}
          >
            <CardContent>
              <CardMedia
                component="img"
                height={260}
                image={item.image}
                alt={item.alt}
                sx={{
                  borderRadius: 2,
                  display: "block",
                  objectFit: "cover",
                  transition: "all 0.3s ease",
                }}
              />
              <Box sx={{ p: 2 }}>
                <Typography
                  component="p"
                  sx={{
                    mb: 0.5,
                    color: "#69A393",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                  }}
                >
                  {item.mainHeading}
                </Typography>

                <Typography component="span" sx={{ fontWeight: 600 }}>
                  {item.title}
                </Typography>

                <Box
                  sx={{
                    mt: 1,
                    color: "#9C6B28",
                    fontSize: 17,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.1,
                  }}
                >
                  <StarIcon fontSize="small" /> {item.rating}
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ mt: 2, fontWeight: 600 }}>
                    ${item.price}
                  </Typography>
                  <IconButton
                    edge="end"
                    aria-label={`Add ${item.title} to cart`}
                    onClick={() => alert(`${item.title} added to cart`)}
                    sx={{
                      color: "#fff",
                      bgcolor: "#033225",
                      borderRadius: 5,
                      boxShadow: "0 4px 14px rgba(3, 50, 37, 0.25)",
                      // Use a spring-like cubic-bezier transition for a lively hover effect.
                      transition:
                        "all 0.45s cubic-bezier(0.68, -0.6, 0.32, 1.6)",
                      "&:hover": {
                        transform: "translateY(-3px) scale(1.02)",
                        bgcolor: "#054735",
                        boxShadow: "0 16px 28px rgba(3, 50, 37, 0.4)",
                      },
                    }}
                  >
                    <LocalMallIcon
                      fontSize="medium"
                      sx={{
                        transition: "all 0.2s ease",
                        ":hover": { transform: "scale(1.03)" },
                      }}
                    />
                  </IconButton>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default function CategoryTabs() {
  // const [searchParams] = useSearchParams();
  // const query = (searchParams.get("q") || "").trim().toLowerCase();
  const { slug } = useParams();
  // const navigate = useNavigate();
  const location = useLocation();
  const tabsRef = useRef(null);

  const matchesSearch = (item) =>
    item.title.toLowerCase().includes(value) ||
    item.mainHeading.toLowerCase().includes(value);

  const [searchParams, setSearchParams] = useSearchParams();
  const value = slugToTab[searchParams.get("tab")] ?? 0;

  const allItems = value
    ? categoriesData.filter(matchesSearch)
    : categoriesData;

  const handleChange = (_event, newValue) => {
    setSearchParams(
      (params) => {
        params.set("tab", tabSlugs[newValue]);
        return params;
      },
      { replace: true },
    );
  };

  // const handleChange = (_event, newValue) => {
  //   navigate(`/categories/${tabSlugs[newValue]}`);
  // };

  // Menu se aane par tabs tak scroll
  useEffect(() => {
    if (!slug) return;

    const timer = setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);

    return () => clearTimeout(timer);
  }, [slug, location.key]);

  const homeDecorItems = allItems.filter(
    (item) => item.category === "homeDecor",
  );
  const woodenCraftItems = allItems.filter(
    (item) => item.category === "woodenCrafts",
  );

  return (
    <Box
      id="products"
      ref={tabsRef}
      sx={{ width: "100%", p: 3, mb: 4, scrollMarginTop: "80px" }}
    >
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="Product category tabs"
        sx={{
          "& .MuiTabs-indicator": { display: "none" },
          "& .MuiTab-root": {
            minHeight: 40,
            minWidth: "auto",
            mt: 2,
            py: 1,
            mx: 0.5,
            textTransform: "none",
            fontFamily: "sans-serif",
            fontSize: 15,
            fontWeight: 500,
            color: "#6E6D68",
            border: "1px solid transparent",
            borderRadius: "50px",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "#00392A",
              backgroundColor: "rgba(0, 57, 42, 0.05)",
              boxShadow: "0 4px 12px rgba(0, 57, 42, 0.12)",
              transform: "translateY(-2px)",
            },
          },
          "& .MuiTab-root.Mui-selected": {
            color: "#00392A",
            fontWeight: 600,
            borderColor: "#69b7a2",
            backgroundColor: "#F5EFE4",
            borderRadius: "50px",
            boxShadow: "0 3px 10px rgba(0, 57, 42, 0.15)",
          },
          "& .MuiTab-root.Mui-focusVisible": {
            backgroundColor: "rgba(0, 57, 42, 0.08)",
          },
        }}
      >
        <Tab
          id="category-tab-0"
          aria-controls="category-tabpanel-0"
          label="All Pieces"
        />
        <Tab
          id="category-tab-1"
          aria-controls="category-tabpanel-1"
          label="Home decor"
        />
        <Tab
          id="category-tab-2"
          aria-controls="category-tabpanel-2"
          label="Wooden crafts"
        />
        <Tab
          id="category-tab-3"
          aria-controls="category-tabpanel-3"
          label="Coming soon"
        />
      </Tabs>

      <CustomTabPanel value={value} index={0}>
        <ProductGrid items={categoriesData} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ProductGrid items={homeDecorItems} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <ProductGrid items={woodenCraftItems} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Typography sx={{ py: 4, textAlign: "center", color: "#6E6D68" }}>
          New handcrafted pieces are coming soon.
        </Typography>
      </CustomTabPanel>
    </Box>
  );
}
