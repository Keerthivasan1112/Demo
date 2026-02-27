import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Home() {
  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col md={12}>
          <h1 className="mb-4">Welcome to RentalApp</h1>
          <p className="lead">
            Find and rent the perfect property for you and your family.
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={6} lg={4}>
          <Card className="h-100">
            <Card.Body>
              <h5 className="card-title">🏠 Easy Search</h5>
              <p className="card-text">
                Browse through hundreds of available properties with detailed information and photos.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100">
            <Card.Body>
              <h5 className="card-title">💳 Secure Payment</h5>
              <p className="card-text">
                Pay rent securely online with multiple payment options and instant confirmation.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100">
            <Card.Body>
              <h5 className="card-title">📹 Video Tour</h5>
              <p className="card-text">
                View virtual tours and videos of properties from the comfort of your home.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={12}>
          <Card className="bg-light">
            <Card.Body className="text-center py-5">
              <h3>Ready to find your next home?</h3>
              <p className="mt-3">Explore available properties and start your rental journey today.</p>
              <Button variant="primary" size="lg" href="/dashboard">
                View Properties
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
