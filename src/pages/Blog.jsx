import { Container, Row, Col, Card } from "react-bootstrap";

function Blog() {
  const posts = [
    {
      title: "Top 5 Benefits of Renting Machinery",
      date: "Aug 25, 2025",
      desc: "Learn why renting construction machinery can save costs and improve efficiency.",
    },
    {
      title: "How to Maintain Excavators",
      date: "July 14, 2025",
      desc: "Essential tips for keeping your excavators running smoothly.",
    },
    {
      title: "Choosing the Right Spare Parts",
      date: "June 30, 2025",
      desc: "A guide to selecting high-quality spare parts for heavy machines.",
    },
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Our Blog</h2>
      <Row>
        {posts.map((post, idx) => (
          <Col md={4} key={idx} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body>
                <Card.Title>{post.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{post.date}</Card.Subtitle>
                <Card.Text>{post.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Blog;
