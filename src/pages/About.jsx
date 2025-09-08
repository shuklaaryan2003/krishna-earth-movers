import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { useTheme } from "@mui/material/styles";

const AboutSection = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const sectionStyle = {
    padding: "70px 0 100px 0",
    background: isDark ? theme.palette.background.default : theme.palette.background.default,
  };

  const cardStyle = {
    padding: "25px 20px",
    background: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.04)",
    borderRadius: "20px",
    backdropFilter: "blur(10px)",
    boxShadow: isDark ? "0 8px 25px rgba(0,0,0,0.4)" : "0 8px 20px rgba(0,0,0,0.12)",
    transition: "0.3s ease",
  };

  const headingColor = theme.palette.warning.main; // keep the brand orange
  const textPrimary = theme.palette.text.primary;
  const textSecondary = theme.palette.text.secondary;

  return (
    <section style={sectionStyle}>
      <Container>
        {/* Founder 1: Vandana */}
        <Row className="align-items-center mb-5">
          <Col md={4} className="text-center mb-4 mb-md-0">
            <div style={cardStyle} className="hover-card">
              <Image
                src="/assets/IMG_9058-removebg.png"
                alt="Vandana Shukla"
                roundedCircle
                fluid
                style={{
                  width: "180px",
                  height: "180px",
                  objectFit: "cover",
                  border: `4px solid ${headingColor}`,
                }}
              />
              <h3 style={{ fontWeight: "700", color: headingColor, marginTop: "15px" }}>
                Vandana Shukla
              </h3>
              <p style={{ color: textSecondary, marginBottom: "0" }}>Co-Founder</p>
            </div>
          </Col>
          <Col md={8}>
            <p style={{ fontSize: "1.1rem", color: textPrimary, lineHeight: "1.8" }}>
              Vandana Shukla, co-founder of Krishna Earth Movers, has been instrumental
              in building the company's reputation for excellence. With a focus on
              client satisfaction and service quality, she ensures that every aspect of
              the business reflects trust, efficiency, and professionalism.
            </p>
          </Col>
        </Row>

        {/* Founder 2: Nitin */}
        <Row className="align-items-center mb-5 flex-md-row-reverse">
          <Col md={4} className="text-center mb-4 mb-md-0">
            <div style={cardStyle} className="hover-card">
              <Image
                src="/assets/2f84f7a6-d22b-46b3-844d-e8e32b9d49f6-removebg.jpg"
                alt="Nitin Shukla"
                roundedCircle
                fluid
                style={{
                  width: "180px",
                  height: "180px",
                  objectFit: "cover",
                  border: `4px solid ${headingColor}`,
                }}
              />
              <h3 style={{ fontWeight: "700", color: headingColor, marginTop: "15px" }}>
                Nitin Shukla
              </h3>
              <p style={{ color: textSecondary, marginBottom: "0" }}>Co-Founder</p>
            </div>
          </Col>
          <Col md={8}>
            <p style={{ fontSize: "1.1rem", color: textPrimary, lineHeight: "1.8" }}>
              Nitin Shukla, co-founder of Krishna Earth Movers, brings years of industry
              expertise and hands-on experience. His vision and leadership have played a
              key role in delivering reliable machines and quality services that have
              earned the trust of clients across Udaipur and beyond.
            </p>
          </Col>
        </Row>

        {/* Company Details */}
        <Row className="align-items-center mt-5">
          <Col md={12}>
            <h2 style={{ fontWeight: "800", marginBottom: "20px", color: headingColor, fontSize: "2.5rem", textAlign: "center" }}>
              About Krishna Earth Movers
            </h2>
            <p style={{ fontSize: "1.2rem", color: textPrimary, lineHeight: "1.9", textAlign: "center" }}>
              Krishna Earth Movers, led by Nitin and Vandana Shukla, is a trusted name in the construction and earthmoving industry. We specialize in renting out top-notch machines, including Poclain excavators, while also providing high-quality spare parts and maintenance support. Our goal is to ensure client satisfaction by offering dependable, cost-effective, and efficient solutions that empower every project to succeed.
            </p>
          </Col>
        </Row>

        {/* Map Section */}
        <Row className="mt-5">
          <Col md={12}>
            <h2 style={{ fontWeight: "800", marginBottom: "20px", color: headingColor, fontSize: "2.2rem", textAlign: "center" }}>
              Our Location
            </h2>
            <div style={{ borderRadius: "15px", overflow: "hidden", boxShadow: isDark ? "0 12px 35px rgba(0,0,0,0.6)" : "0 10px 24px rgba(0,0,0,0.12)" }}>
              <iframe
                title="Krishna Earth Moves Services Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.28140636601!2d73.7177053!3d24.5620659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967ef64e5b8b695%3A0x3b8a07d3a3664fde!2sKrishna%20Earth%20moves%20services!5e0!3m2!1sen!2sin!4v1693660000000!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Hover effect */}
      <style>
        {`
          .hover-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 30px rgba(255,165,0,0.4);
          }
        `}
      </style>
    </section>
  );
};

export default AboutSection;
