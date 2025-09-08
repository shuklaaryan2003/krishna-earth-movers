import React, { useEffect } from "react";
import { Box, Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  { img: "/assets/jcb-js200.jpeg", title: "Excavator Rental", desc: "High-quality Poclain excavators for rent." },
  { img: "/assets/Parts Road Co_, the ultimate heavy parts solution provider in South Korea.jpeg", title: "Spare Parts", desc: "Genuine spare parts for machines." },
  { img: "/assets/IMG_4831.jpg", title: "Machine Maintenance", desc: "Trusted maintenance services." },
];

export default function Services() {
  useEffect(() => { AOS.init({ duration: 1200 }); }, []);

  return (
    <Box id="services" sx={{ pt: 4, pb: 0, textAlign: "center" }}>
      <Typography variant="h3" sx={{ mb: 2, fontWeight: 800, color: "#FFA500" }}>Our Services</Typography>
      <Grid container spacing={2} justifyContent="center" sx={{ mb: 0, pb: 0 }}>
        {services.map((s, i) => (
          <Grid item xs={12} sm={6} md={4} key={i} data-aos="fade-up">
            <motion.div whileHover={{ scale: 1.03 }}>
              <Card
                component={Link}
                to="/services"
                elevation={3}
                sx={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "pointer",
                  textDecoration: "none",
                  color: "inherit",
                  "&:hover": {
                    boxShadow: 8,
                  },
                }}
              >
                <CardMedia component="img" height="280" image={s.img} alt={s.title} />
                <CardContent sx={{ py: 1.5, px: 2 }}>
                  <Typography variant="h6" sx={{ mb: 0.5 }}>{s.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4 }}>{s.desc}</Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}


