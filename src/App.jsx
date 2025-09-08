import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useEffect, useMemo, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { ThemeProvider, CssBaseline, useMediaQuery, useTheme } from "@mui/material";
import { getTheme } from "./theme";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import CallToAction from "./pages/CallToAction";
import Gallery from "./pages/Gallery";

function App() {
  const [mode, setMode] = useState("dark");
  const theme = useMemo(() => getTheme(mode), [mode]);
  
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);
  
  // Component to handle responsive navbar spacing
  const NavbarSpacer = () => {
    const currentTheme = useTheme();
    const isMobile = useMediaQuery(currentTheme.breakpoints.down('md'));
    const paddingTop = isMobile ? '56px' : '64px';
    return <div style={{ paddingTop }} />;
  };
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ backgroundColor: theme.palette.background.default, minHeight: '100vh' }}>
        <Router>
          <ScrollToTop />
          <Navbar darkMode={mode === "dark"} toggleDarkMode={() => setMode(mode === "dark" ? "light" : "dark")} />
          <NavbarSpacer />
          <div>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/call-to-action" element={<CallToAction />} />
            </Routes>
          </div>
          <Footer />
        </Router>
      </div>
    </ThemeProvider>
  );
}

export default App;

