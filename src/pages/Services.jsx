import { Container, Row, Col, Card } from "react-bootstrap";

function Services() {
  const services = [
    {
      title: "Machinery Rental",
      desc: "Reliable machinery for construction and earthmoving projects.",
      img: "/assets/jcb-js200.jpeg",
    },
    {
      title: "Spare Parts Supply",
      desc: "Genuine and durable spare parts for heavy equipment.",
      img: "/assets/Parts Road Co_, the ultimate heavy parts solution provider in South Korea.jpeg",
    },
    {
      title: "Earthmoving Solutions",
      desc: "End-to-end earthmoving and excavation services.",
      img: "/assets/IMG_4831.jpg",
    },
  ];

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      <Container className="py-5" style={{ flex: '1' }}>
        <h2 className="text-center mb-4">Our Services</h2>
        <Row>
          {services.map((service, idx) => (
            <Col md={4} key={idx} className="mb-4">
              <Card className="h-100 shadow">
                <Card.Img
                  variant="top"
                  src={service.img}
                  alt={service.title}
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{service.title}</Card.Title>
                  <Card.Text>{service.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Services;
