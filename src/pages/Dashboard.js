import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Alert } from 'react-bootstrap';
import axios from 'axios';

function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState('');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/properties', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setProperties(response.data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setProperties(sampleProperties);
    } finally {
      setLoading(false);
    }
  };

  const handlePayRent = (property) => {
    setSelectedProperty(property);
    setShowPaymentModal(true);
    setPaymentMessage('');
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentLoading(true);
    
    try {
      await axios.post(
        'http://localhost:5000/api/payments/create',
        {
          propertyId: selectedProperty._id,
          amount: selectedProperty.rent,
          month: new Date().toISOString().slice(0, 7),
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      
      setPaymentMessage('✓ Payment successful! Rent paid for this month.');
      setTimeout(() => {
        setShowPaymentModal(false);
      }, 2000);
    } catch (error) {
      setPaymentMessage('✗ Payment failed. Please try again.');
    } finally {
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return <Container className="py-5 text-center">Loading properties...</Container>;
  }

  return (
    <Container fluid className="py-5">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Browse and manage your rental properties</p>
      </div>

      <Row className="mb-4">
        <Col md={12}>
          <h3>Available Properties</h3>
        </Col>
      </Row>

      <div className="video-grid">
        {properties.map((property) => (
          <Card key={property._id} className="video-card">
            <Card.Body>
              <Card.Title>{property.name}</Card.Title>
              <Card.Text>{property.description}</Card.Text>
              <Card.Text>
                <strong>Location:</strong> {property.location}
              </Card.Text>
              <Card.Text>
                <strong>Rent:</strong> ${property.rent}/month
              </Card.Text>
              
              {property.videoUrl && (
                <div className="mb-3">
                  <video 
                    width="100%" 
                    height="200" 
                    controls
                    style={{ borderRadius: '4px' }}
                  >
                    <source src={property.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}

              <Button 
                variant="success" 
                className="w-100"
                onClick={() => handlePayRent(property)}
              >
                💳 Pay Rent
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            Pay Rent - {selectedProperty?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {paymentMessage && (
            <Alert variant={paymentMessage.includes('✓') ? 'success' : 'danger'}>
              {paymentMessage}
            </Alert>
          )}
          <Form onSubmit={handlePaymentSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Property</Form.Label>
              <Form.Control 
                type="text" 
                value={selectedProperty?.name || ''} 
                disabled 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control 
                type="text" 
                value={`$${selectedProperty?.rent || 0}`} 
                disabled 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Card Number</Form.Label>
              <Form.Control 
                type="text"
                placeholder="1234 5678 9012 3456"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Expiry Date</Form.Label>
              <Form.Control 
                type="text"
                placeholder="MM/YY"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>CVV</Form.Label>
              <Form.Control 
                type="text"
                placeholder="123"
                required
              />
            </Form.Group>
            <Button 
              variant="primary" 
              type="submit" 
              className="w-100"
              disabled={paymentLoading}
            >
              {paymentLoading ? 'Processing...' : 'Complete Payment'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

const sampleProperties = [
  {
    _id: '1',
    name: 'Modern Downtown Apartment',
    location: 'Downtown, City Center',
    rent: 1500,
    description: 'Beautiful 2-bedroom apartment with city view',
    videoUrl: null,
  },
  {
    _id: '2',
    name: 'Suburban Family Home',
    location: 'Suburbs, Quiet Area',
    rent: 2000,
    description: 'Spacious 3-bedroom house with garden',
    videoUrl: null,
  },
  {
    _id: '3',
    name: 'Luxury Penthouse',
    location: 'Uptown District',
    rent: 3500,
    description: 'Stunning penthouse with panoramic views',
    videoUrl: null,
  },
  {
    _id: '4',
    name: 'Cozy Studio',
    location: 'Arts District',
    rent: 1000,
    description: 'Perfect starter apartment for professionals',
    videoUrl: null,
  },
];

export default Dashboard;
