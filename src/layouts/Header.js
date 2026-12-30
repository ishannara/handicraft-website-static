import React from "react";
import {
  useNavigate,
  useLocation,
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  AppBar,
  Avatar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Paper,
  Collapse,
  InputAdornment,
} from "@mui/material";

import {
  Search as SearchIcon,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Close as CloseIcon,
} from "@mui/icons-material";

import RH_logo from "../assets/logos/RH_logo.png";
import Profile from "../profile/Profile";
// import CategoryTabs from "../muiComponent/CustomTabPanel";

const navItems = [
  { title: "Home", id: "home" },
  { title: "Categories", id: "categories", dropdown: true },
  { title: "About", id: "about" },
  { title: "Contact", id: "contact" },
];

const categoryItems = [
  { label: "All Pieces", slug: "all" },
  { label: "Wooden Crafts", slug: "wooden-craft" },
  { label: "Home Decor", slug: "home-decor" },
  { label: "Traditional Art", slug: "traditional-art" },
  { label: "Gift Items", slug: "gift-items" },
];

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [openSearchbar, setOpenSearchbar] = React.useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchValue = searchParams.get("q") || "";

  const timerRef = React.useRef(null);

  const openMenu = Boolean(anchorEl);

  // Active category
  const activeCategory = location.pathname.startsWith("/categories");

  // Navigation
  // const handleNavigation = (id) => {
  //   // navigate(link);
  //   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  //   setAnchorEl(null);
  // };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setAnchorEl(null);
  };

  // Open menu
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Close menu
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  // Search timer
  const clearSearchTimer = () => {
    clearTimeout(timerRef.current);
  };

  const startSearchTimer = () => {
    clearSearchTimer();
    timerRef.current = setTimeout(() => {
      setOpenSearchbar(false);
      setSearchParams("");
    }, 5000);
  };

  // Search toggle
  const handleToggleSearch = () => {
    if (openSearchbar) {
      clearSearchTimer();
      setOpenSearchbar(false);
      setSearchParams("");
    } else {
      setOpenSearchbar(true);
      startSearchTimer();
    }
  };

  // Search input
  const handleSearchChange = (event) => {
    const value = event.target.value;
    if (value) {
      setSearchParams({ q: value }, { replace: true });
      clearSearchTimer();
    } else {
      setSearchParams({}, { replace: true });
      startSearchTimer();
    }
    // Result dikhane ke liye products tak scroll
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchParams({}, { replace: true });
    startSearchTimer();
  };

  React.useEffect(() => {
    return () => clearSearchTimer();
  }, []);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          backgroundColor: "#FFFFED",
          color: "#00392A",
          borderBottom: "1px solid rgba(0, 57, 42, 0.12)",
          boxShadow: "0 4px 20px rgba(0, 57, 42, 0.08)",
        }}
      >
        <Toolbar
          sx={{
            minHeight: "80px !important",
            px: { xs: 2, md: 4 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1, md: 2 },
            flexWrap: "wrap",
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              flexShrink: 0,
            }}
          >
            <Avatar
              src={RH_logo}
              alt="Royal Handicraft logo"
              sx={{
                width: { xs: 48, md: 65 },
                height: { xs: 48, md: 65 },
                border: "1px solid rgba(0, 57, 42, 0.15)",
              }}
            />

            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontSize: { xs: 16, md: 24 },
                  fontWeight: 700,
                  fontFamily: "serif",
                  color: "#00392A",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                Royal Handicraft
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: { xs: 8, md: 11 },
                  letterSpacing: "0.5px",
                  fontFamily: "serif",
                  color: "#64756C",
                  whiteSpace: "nowrap",
                }}
              >
                Crafting Elegance, Preserving Heritage
              </Typography>
            </Box>
          </Box>

          {/* Navigation */}
          <Box
            sx={{
              display: "flex",
              flex: 1,
              justifyContent: { xs: "flex-start", md: "center" },
              alignItems: "center",
              gap: 1,
              order: { xs: 3, md: 2 },
              width: { xs: "100%", md: "auto" },
              overflowX: "auto",

              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.link}
                // onClick={(event) =>
                //   item.dropdown
                //     ? handleOpenMenu(event)
                //     : handleNavigation(item.link)
                // }
                onClick={(event) =>
                  item.dropdown
                    ? handleOpenMenu(event)
                    : scrollToSection(item.id)
                }
                sx={{
                  minWidth: "auto",
                  height: 42,
                  px: 2,
                  flexShrink: 0,
                  color:
                    item.dropdown && (openMenu || activeCategory)
                      ? "#FFFFFF"
                      : "#00392A",
                  backgroundColor:
                    item.dropdown && (openMenu || activeCategory)
                      ? "#00392A"
                      : "transparent",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  borderRadius: "10px",
                  transition: "all 0.3s ease",

                  "&:hover": {
                    backgroundColor: "#00392A",
                    color: "#FFFFFF",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0, 57, 42, 0.18)",
                  },
                }}
              >
                {item.title}

                {item.dropdown &&
                  (openMenu ? (
                    <KeyboardArrowUp sx={{ ml: 0.3 }} />
                  ) : (
                    <KeyboardArrowDown sx={{ ml: 0.3 }} />
                  ))}
              </Button>
            ))}

            {/* Categories Dropdown */}
            <Menu
              anchorEl={anchorEl}
              open={openMenu}
              onClose={handleCloseMenu}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1,
                    minWidth: 210,
                    borderRadius: "12px",
                    border: "1px solid rgba(0, 57, 42, 0.12)",
                    boxShadow: "0 3px 10px rgba(0, 0, 0, 0.10)",
                  },
                },
              }}
            >
              {categoryItems.map((category) => (
                <MenuItem
                  key={category.slug}
                  component={Link}
                  to={`/categories/${category.slug}`}
                  // onClick={handleCloseMenu}
                  onClick={() => {
                    navigate(`/?tab=${category.slug}`);
                    scrollToSection("products");
                  }}
                  selected={
                    location.pathname === `/categories/${category.slug}`
                  }
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#00392A",
                    mx: 1,
                    borderRadius: "8px",
                    transition: "all 0.2s ease",

                    "&:hover": {
                      backgroundColor: "#E8F0EB",
                      pl: 2.5,
                    },

                    "&.Mui-selected": {
                      backgroundColor: "#E8F0EB",
                      fontWeight: 700,
                    },

                    "&.Mui-selected:hover": {
                      backgroundColor: "#DCE9E0",
                    },
                  }}
                >
                  {category.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Search and Profile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              flexShrink: 0,
              order: { xs: 2, md: 3 },
              ml: { xs: "auto", md: 0 },
            }}
          >
            <IconButton
              onClick={handleToggleSearch}
              sx={{
                color: "#00392A",
                backgroundColor: "rgba(0, 57, 42, 0.06)",
                transition: "all 0.3s ease",

                "&:hover": {
                  transform: "translateY(-2px)",
                  backgroundColor: "#00392A",
                  color: "#FFFFFF",
                },
              }}
            >
              <SearchIcon />
            </IconButton>

            <Profile />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Search Section */}
      <Collapse in={openSearchbar} timeout={400} unmountOnExit>
        <Paper
          elevation={0}
          sx={{
            bgcolor: "#F8F6F0",
            py: 1.4,
            px: 2,
          }}
        >
          <Box sx={{ maxWidth: 700, mx: "auto" }}>
            <TextField
              autoFocus
              fullWidth
              size="medium"
              placeholder="Search products, categories..."
              variant="outlined"
              value={searchValue}
              onChange={handleSearchChange}
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: 40,
                  borderRadius: "30px",
                  backgroundColor: "#FFFFFF",
                  transition: "all 0.3s ease",

                  "& fieldset": {
                    borderColor: "rgba(0, 57, 42, 0.2)",
                  },

                  "&:hover fieldset": {
                    borderColor: "#00392A",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "#00392A",
                    borderWidth: 1.5,
                  },
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="medium" />
                    </InputAdornment>
                  ),
                  endAdornment: searchValue && (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={handleClearSearch}
                        edge="end"
                      >
                        <CloseIcon fontSize="medium" />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>
        </Paper>
      </Collapse>
    </>
  );
}

export default Header;
