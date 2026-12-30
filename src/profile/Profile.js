import {
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  // Typography,
} from "@mui/material";
import { useState } from "react";
import elephant from "../assets/images/elephant.jpg";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // const handleOpenMenu = () => {
  //   setOpen(true);
  // };

  const handleCloseMenu = () => {
    setOpen(false);
  };

  return (
    <>
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={1}
      >
        <IconButton
          edge="end"
          sx={{ bgcolor: "#00392a0f" }}
          onClick={() => setOpen(!open)}
        >
          <Avatar
            src={elephant}
            alt="elephant_image"
            height={100}
            width={100}
          />
        </IconButton>
        {/* menu Section */}
        <Menu
          open={open}
          onClose={handleCloseMenu}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          sx={{ mt: 5.1 }}
          slotProps={{
            paper: {
              sx: {
                mt: 2,
                minWidth: 210,
                borderRadius: "12px",
                border: "1px solid rgba(0, 57, 42, 0.12)",
                boxShadow: "0 3px 10px rgba(0, 0, 0, 0.10)",
              },
            },
          }}
        >
          <MenuItem
            onClick={() => setTimeout(() => navigate("/all"), 2000)}
            sx={{
              fontSize: 14,
              fontWeight: 500,
              color: "#00392A",
              mx: 1,
              borderRadius: "8px",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: "#E8F0EB",
                pl: 2.5,
              },
            }}
          >
            My Profile
          </MenuItem>
          <MenuItem
            sx={{
              fontSize: 14,
              fontWeight: 500,
              color: "#00392A",
              mx: 1,
              borderRadius: "8px",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: "#E8F0EB",
                pl: 2.5,
              },
            }}
          >
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </>
  );
}

export default Profile;
