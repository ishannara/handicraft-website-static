import { Avatar, Box, IconButton, Menu, MenuItem } from "@mui/material";

import { useState } from "react";
import elephant from "../assets/images/elephant.jpg";
import { useNavigate } from "react-router-dom";

import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

function Profile() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // const handleCloseMenu = () => {
  //   setOpen(false);
  // };

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <IconButton
          edge="end"
          sx={{ bgcolor: "#f6fff1" }}
          onClick={() => setOpen(!open)}
        >
          <Avatar
            src={elephant}
            alt="elephant_image"
            sx={{
              height: 35,
              width: 35,
            }}
          />
        </IconButton>

        {/* Menu Section */}
        <Menu
          open={open}
          onClose={() => setOpen(false)}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          slotProps={{
            paper: {
              sx: {
                mt: 6.5,
                minWidth: 170,
                borderRadius: "12px",
                border: "1px solid rgba(0, 57, 42, 0.12)",
                boxShadow: "0 3px 10px rgba(0, 0, 0, 0.10)",
              },
            },
          }}
        >
          <MenuItem
            onClick={() => {
              setOpen(false);
              setTimeout(() => navigate("/all"), 2000);
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 1,
              mx: 1,
              fontSize: 14,
              fontWeight: 500,
              color: "#00392A",
              borderRadius: "8px",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: "#E8F0EB",
              },
            }}
          >
            <PersonIcon
              sx={{
                fontSize: 20,
                color: "#00392A",
              }}
            />
            My Profile
          </MenuItem>
          {/* Logout */}
          <MenuItem
            onClick={() => {
              setOpen(false);
              alert("ok");
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 1,
              mx: 1,
              fontSize: 14,
              fontWeight: 500,
              color: "#a80000",
              borderRadius: "8px",
              transition: "all 0.25s ease",
            }}
          >
            <LogoutIcon
              sx={{
                fontSize: 20,
                color: "#a80000",
              }}
            />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </>
  );
}

export default Profile;
