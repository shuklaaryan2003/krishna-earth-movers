import React from "react";
import { Box, Typography, Link, Stack, IconButton, Divider } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function Footer() {
  return (
    <Box sx={{
      py: 2,
      px: 2,
      textAlign: "center",
      backgroundColor: "#000",
      color: "#fff",
      borderTop: "1px solid rgba(255,255,255,0.12)",
    }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" justifyContent="space-between" sx={{ maxWidth: 1100, mx: "auto" }}>
        <Typography variant="caption" sx={{ opacity: 0.9 }}>
          &copy; 2025 Krishna Earth Movers Services. All rights reserved.
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Link href="/" color="inherit" underline="hover" sx={{ fontSize: 12 }}>Home</Link>
          <Divider orientation="vertical" flexItem sx={{ borderColor: "rgba(255,255,255,0.18)" }} />
          <Link href="/services" color="inherit" underline="hover" sx={{ fontSize: 12 }}>Services</Link>
          <Divider orientation="vertical" flexItem sx={{ borderColor: "rgba(255,255,255,0.18)" }} />
          <Link href="/about" color="inherit" underline="hover" sx={{ fontSize: 12 }}>About</Link>
          <Divider orientation="vertical" flexItem sx={{ borderColor: "rgba(255,255,255,0.18)" }} />
          <Link href="/contact" color="inherit" underline="hover" sx={{ fontSize: 12 }}>Contact</Link>
        </Stack>

        <Stack direction="row" spacing={0.5} alignItems="center">
          <IconButton size="small" color="inherit" aria-label="WhatsApp" href="https://wa.me/919414160104" target="_blank" rel="noopener">
            <WhatsAppIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit" aria-label="Call" href="tel:+919414160104">
            <PhoneIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit" aria-label="Email" href="mailto:nitinshuklavandana@gmail.com">
            <EmailIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit" aria-label="Instagram" href="#">
            <InstagramIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  );
}


