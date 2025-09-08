import React, { useEffect } from "react";
import { Box, Typography, Button, Stack, useMediaQuery } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
  useEffect(() => { AOS.init({ duration: 1200 }); }, []);
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <div id="home" className="hero">
      {/* Prefer uploaded image; fallback to existing asset */}
      <img
        src="/assets/scene-construction-site-with-equipment.jpg"
        alt="Excavator working"
        className="hero-bg"
        loading="eager"
        fetchpriority="high"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/assets/view-heavy-machinery-used-construction-industry.jpg"; }}
      />
      <div className="hero-content">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <Typography 
            variant={isMobile ? "h4" : "h2"} 
            sx={{ 
              fontWeight: "800", 
              mb: 2, 
              textShadow: "0 2px 14px rgba(0,0,0,0.7)", 
              color: "#ffb300",
              fontSize: isMobile ? '2rem' : undefined,
              textAlign: 'center'
            }}
          >
            {isMobile ? "Earth Movers Services" : "Krishna Earth Movers Services"}
          </Typography>
          <Typography 
            variant={isMobile ? "body1" : "h6"} 
            sx={{ 
              mb: 3, 
              color: "#f1f1f1", 
              textShadow: "0 1px 10px rgba(0,0,0,0.65)",
              textAlign: 'center',
              px: isMobile ? 2 : 0
            }}
          >
            Providing Earthmoving Machines, Rentals & Spare Parts with Trusted Service
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            justifyContent="center"
            alignItems="center"
            sx={{ mb: 4, opacity: 0.95 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <ConstructionIcon sx={{ color: "#FFA500" }} />
              <Typography variant="subtitle1">Excavator Rentals</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <BuildCircleIcon sx={{ color: "#FFA500" }} />
              <Typography variant="subtitle1">Genuine Spare Parts</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <EngineeringIcon sx={{ color: "#FFA500" }} />
              <Typography variant="subtitle1">Skilled Operators</Typography>
            </Stack>
          </Stack>
          <Stack direction={isMobile ? "column" : "row"} spacing={2} sx={{ mt: 2, justifyContent: "center", alignItems: "center" }}>
            <Button
              variant="contained"
              color="secondary"
              sx={{ borderRadius: 5, minWidth: isMobile ? '200px' : 'auto' }}
              component={Link}
              to="/services"
            >
              View Rentals
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              sx={{ 
                borderRadius: 5, 
                borderColor: "rgba(255,255,255,0.8)", 
                color: "#fff",
                minWidth: isMobile ? '200px' : 'auto'
              }}
              component={Link}
              to="/contact"
            >
              Get Quote
            </Button>
          </Stack>
        </motion.div>
      </div>
    </div>
  );
}


