import React from "react";
import { Button, Nav, Navbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navs() {
  return (
    <Navbar bg="info" variant="light" expand="lg" sticky="top">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="text-white">
          <h3 className="mb-0">VS</h3>
        </Navbar.Brand>

        {/* Toggle Button for Mobile */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Collapsible Content */}
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} to="/" className="text-white">
              Home
            </Nav.Link>

            <Nav.Link as={Link} to="/vegetables" className="text-white">
              Vegetables
            </Nav.Link>

            <Nav.Link as={Link} to="/fruits" className="text-white">
              Fruits
            </Nav.Link>

            <Nav.Link as={Link} to="/snacks" className="text-white">
              Snacks
            </Nav.Link>

            <Nav.Link as={Link} to="/ice" className="text-white">
              Ice Creams
            </Nav.Link>

            <Nav.Link as={Link} to="/contact" className="text-white">
              Contact Us
            </Nav.Link>

            {/* Buttons */}
            <Nav.Link as={Link} to="/buy">
              <Button size="sm" className="me-lg-2 my-1">
                Buy Now
              </Button>
            </Nav.Link>

            <Nav.Link as={Link} to="/account">
              <Button size="sm" className="me-lg-2 my-1">
                Create Account
              </Button>
            </Nav.Link>

            <Nav.Link as={Link} to="/sign">
              <Button size="sm" className="my-1">
                Sign Up
              </Button>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navs;

