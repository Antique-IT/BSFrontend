/** @format */

// bsapp/src/components/layout/Navbar.js
import React, { useState } from "react";
// 1. Import Link from react-router-dom
import { useNavigate, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useAuth } from "../../controllers/AuthController";

const AppNavbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  // State to control the expanded/collapsed state of the navbar
  const [expanded, setExpanded] = useState(false);

  // Function to manually close the navbar
  const handleNavClose = () => setExpanded(false);

  const handleLogout = async () => {
    await logout();
    // Close the navbar before navigating away
    handleNavClose();
    navigate("/login"); // Redirect to login page after logout
  };

  // Function to handle the navbar toggle button click
  const handleToggle = (expandedState) => {
    setExpanded(expandedState);
  };

  return (
    // Bind the expanded state and onToggle handler
    <Navbar
      collapseOnSelect
      bg="dark"
      variant="dark"
      expand="lg"
      expanded={expanded}
      onToggle={handleToggle}
      fixed="top"
    >
      <Container>
        {/* On mobile, clicking the Brand should close the menu too */}
        {/* Use as={Link} and to="/" for the Brand */}
        <Navbar.Brand as={Link} to="/" onClick={handleNavClose}>
          Barangay Name
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav
            className="ms-2 my-2 my-lg-0 text-end"
            style={{ maxHeight: "auto" }}
          >
            {/* 🔽 Use as={Link} and to="..." instead of href="..." 🔽 */}
            <Nav.Link as={Link} to="/" onClick={handleNavClose}>
              Home
            </Nav.Link>
            {isAuthenticated && user?.role === "Standard" && (
              <Nav.Link as={Link} to="/dashboard" onClick={handleNavClose}>
                User Dashboard
              </Nav.Link>
            )}
            {isAuthenticated && user?.role === "Admin" && (
              <Nav.Link as={Link} to="/admin" onClick={handleNavClose}>
                Admin Dashboard
              </Nav.Link>
            )}
            <Nav.Link
              as={Link}
              to="/request-certificate"
              onClick={handleNavClose}
            >
              Request Certificate
            </Nav.Link>
          </Nav>
          <Nav className="ms-auto text-end">
            {!isAuthenticated ? (
              // Use as={Link} and to="/login"
              <Nav.Link as={Link} to="/login" onClick={handleNavClose}>
                Login
              </Nav.Link>
            ) : (
              <>
                {/* handleLogout already calls handleNavClose inside */}
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
