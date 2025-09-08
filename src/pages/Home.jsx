import React, { useEffect } from "react";
import { Box, Grid, Typography, Paper } from "@mui/material";
import Hero from "../components/Hero";
import Services from "../components/Services";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonials = [
  { name: "Bhanwar Singh", feedback: "Krishna Earth Movers provided us the best excavator rental service. Highly reliable!" },
  { name: "Love Kumar", feedback: "Amazing support and genuine spare parts. We always trust their service." },
  { name: "Dharmendra Singh", feedback: "Fast delivery and excellent maintenance. Very satisfied with their machines." }
];

function Home() {
  useEffect(() => { AOS.init({ duration: 1200 }); }, []);

  return (
    <div>
      <Hero />
      <Services />
      {/* Why Choose Us Section */}
      <Box id="why-us" sx={{ py: 8 }}>
        <Box sx={{ maxWidth: 1100, mx: "auto", px: 2 }}>
          <Grid container spacing={0} alignItems="center" justifyContent="center" sx={{ textAlign: "center" }}>
            <Grid item xs={12} data-aos="fade-up">
              <Typography variant="h4" sx={{ fontWeight: 800, color: "#FFA500", textAlign: "center", mb: 1 }}>
                Why Choose Us?
              </Typography>
            </Grid>
            <Grid item xs={12} sx={{ mt: 3 }}>
              <Grid container spacing={4} justifyContent="center" alignItems="flex-start">
                <Grid item xs={12} md={4} data-aos="fade-up">
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, textAlign: "center" }}>20+ Years Experience</Typography>
                  <Typography sx={{ textAlign: "center", opacity: 0.9, mt: 1.5 }}>Over two decades of trusted service in the earthmoving industry.</Typography>
                </Grid>
                <Grid item xs={12} md={4} data-aos="fade-up" data-aos-delay="100">
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, textAlign: "center" }}>Quality Assurance</Typography>
                  <Typography sx={{ textAlign: "center", opacity: 0.9, mt: 1.5 }}>We provide only genuine parts and well-maintained machinery.</Typography>
                </Grid>
                <Grid item xs={12} md={4} data-aos="fade-up" data-aos-delay="200">
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, textAlign: "center" }}>24/7 Support</Typography>
                  <Typography sx={{ textAlign: "center", opacity: 0.9, mt: 1.5 }}>Round-the-clock customer support for all your needs.</Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Box>
      
      {/* Customer Testimonials Section */}
      <Box id="testimonials" sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} data-aos="fade-up">
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 800, color: "#FFA500", textAlign: "center" }}>
              What Our Customers Say
            </Typography>
            <Grid container spacing={3} justifyContent="center">
              {testimonials.map((t, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Paper elevation={3} sx={{ p: 3, minHeight: "140px", bgcolor: "#ffffff", color: "#121212" }}>
                    <Typography variant="body1" sx={{ mb: 1, fontStyle: "italic" }}>
                      "{t.feedback}"
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                      - {t.name}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

export default Home;
