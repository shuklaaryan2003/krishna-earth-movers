import React from "react";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.2,
      }}
    >
      {/* Big Letters */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: "800",
          letterSpacing: "0.3rem",
          color: "#FFA500", // orange highlight
        }}
      >
        K | E | M
      </Typography>

      {/* Small Tagline */}
      <Typography
        variant="caption"
        sx={{
          fontSize: "0.75rem",
          color: "#bbb",
          fontWeight: 500,
        }}
      >
        Krishna Earth Movers Services
      </Typography>
    </Box>
  );
}
