import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Drawer, List, ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" }
  ];

  const drawer = (
    <Box sx={{ textAlign: 'center', bgcolor: '#000', height: '100%', color: '#fff' }}>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton component={Link} to={item.path} onClick={handleDrawerToggle}>
              <ListItemText primary={item.label} sx={{ color: '#fff' }} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton onClick={toggleDarkMode}>
            <ListItemText primary="Toggle Theme" sx={{ color: '#fff' }} />
            <Brightness4Icon sx={{ ml: 1, color: '#fff' }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" elevation={4} sx={{ bgcolor: "#000", color: "#fff" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
          {/* LOGO TEXT */}
          <Box 
            component={Link} 
            to="/" 
            sx={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit", flexGrow: isMobile ? 1 : 0 }}
          >
            <Typography 
              variant={isMobile ? "h6" : "h5"}
              sx={{ 
                fontWeight: "bold", 
                letterSpacing: isMobile ? 1 : 2, 
                background: "linear-gradient(90deg, #ffb347, #ffcc33)", 
                WebkitBackgroundClip: "text", 
                WebkitTextFillColor: "transparent",
                mr: 1
              }}
            >
              K&nbsp;E&nbsp;M
            </Typography>
            {!isMobile && (
              <Typography 
                variant="subtitle1" 
                sx={{ fontWeight: 400, color: "#fff", opacity: 0.9 }}
              >
                | Krishna Earth Movers Services
              </Typography>
            )}
          </Box>

          {/* DESKTOP NAV LINKS */}
          {!isMobile ? (
            <Box>
              {navItems.map((item) => (
                <Button key={item.label} color="inherit" component={Link} to={item.path}>
                  {item.label}
                </Button>
              ))}
              <IconButton sx={{ ml: 1 }} color="inherit" onClick={toggleDarkMode}>
                <Brightness4Icon />
              </IconButton>
            </Box>
          ) : (
            /* MOBILE MENU BUTTON */
            <IconButton color="inherit" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': {
            bgcolor: '#000',
            width: 240,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
