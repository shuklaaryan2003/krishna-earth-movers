import { Container, Button } from "react-bootstrap";

function CallToAction() {
  return (
    <div className="cta-section text-center text-light d-flex align-items-center">
      <Container>
        <h2 className="fw-bold">Ready to Start Your Project?</h2>
        <p>Contact Krishna Earth Movers Services today and get reliable support for your construction needs.</p>
        <Button variant="warning" size="lg" href="/contact">
          Contact Us Now
        </Button>
      </Container>
    </div>
  );
}

export default CallToAction;
