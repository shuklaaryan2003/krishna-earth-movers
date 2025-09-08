import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { TelephoneFill, GeoAltFill, EnvelopeFill, ClockFill } from "react-bootstrap-icons";
import { motion } from "framer-motion";
import { useTheme } from "@mui/material/styles";

const ContactSection = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const contactCards = [
    {
      icon: <TelephoneFill size={32} className="text-warning" />,
      title: "Phone",
      content: (
        <>
          <a href="tel:+917976504779" className={`d-block text-decoration-none ${isDark ? 'text-light' : 'text-dark'}`}>+91 79765 04779</a>
          <a href="tel:+919414160104" className={`d-block text-decoration-none ${isDark ? 'text-light' : 'text-dark'}`}>+91 94141 60104</a>
        </>
      )
    },
    {
      icon: <GeoAltFill size={32} className="text-warning" />,
      title: "Address",
      content: (
        <span className={isDark ? 'text-light' : 'text-dark'}>
          Shop No. 8, Panchseal Market<br />
          Hiran Mangri, Sec-5, Udaipur - 313001 (Raj)
        </span>
      )
    },
    {
      icon: <EnvelopeFill size={32} className="text-warning" />,
      title: "Email",
      content: (
        <a href="mailto:nitinshuklavandana@gmail.com" className={`text-decoration-none ${isDark ? 'text-light' : 'text-dark'}`}>
          nitinshuklavandana@gmail.com
        </a>
      )
    },
    {
      icon: <ClockFill size={32} className="text-warning" />,
      title: "Business Hours",
      content: (
        <span className={isDark ? 'text-light' : 'text-dark'}>
          Mon - Sat: 9:00 AM - 7:00 PM <br /> Sunday: Closed
        </span>
      )
    }
  ];

  return (
    <section
      id="contact"
      className="py-5"
      style={{
        background: isDark 
          ? "linear-gradient(180deg, #0a0a0a, #1a1a1a)" 
          : "linear-gradient(180deg, #f8f9fa, #e9ecef)",
        color: isDark ? "#fff" : "#212529",
        minHeight: '100%',
        flex: '1',
        transition: 'all 0.3s ease'
      }}
    >
      <Container>
        <h2
          className="text-center mb-5 fw-bold"
          style={{
            fontSize: "2.8rem",
            background: "linear-gradient(90deg, #ffb347, #ffcc33)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textTransform: "uppercase",
            letterSpacing: "2px"
          }}
        >
          Contact Us
        </h2>
        <Row className="gy-4">
          {contactCards.map((card, idx) => (
            <Col key={idx} xs={12} sm={6} md={6} lg={3}>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 200, 50, 0.3)" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="h-100"
              >
                <div
                  className="p-4 h-100 d-flex flex-column align-items-start rounded-3"
                  style={{
                    background: isDark 
                      ? "rgba(255,255,255,0.05)" 
                      : "rgba(255,255,255,0.9)",
                    backdropFilter: "blur(10px)",
                    border: isDark 
                      ? "1px solid rgba(255,255,255,0.1)" 
                      : "1px solid rgba(0,0,0,0.1)",
                    transition: "all 0.3s ease",
                    boxShadow: isDark 
                      ? "0 4px 12px rgba(0,0,0,0.3)" 
                      : "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                >
                  <div className="mb-3">{card.icon}</div>
                  <h5 className="fw-bold mb-2" style={{ color: "#ffcc33" }}>
                    {card.title}
                  </h5>
                  <div style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>{card.content}</div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;

