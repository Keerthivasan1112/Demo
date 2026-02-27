import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Button } from 'react-bootstrap';

function Navigation({ onLogout }) {
  return (
    <Navbar bg="dark" expand="lg" sticky="top">
      <div className="container-fluid">
        <Navbar.Brand as={Link} to="/dashboard" className="text-white">
          🏠 RentalApp
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home" className="text-white me-3">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/dashboard" className="text-white me-3">
              Dashboard
            </Nav.Link>
            <Button 
              variant="outline-light" 
              onClick={onLogout}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

export default Navigation;
