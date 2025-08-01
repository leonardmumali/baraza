import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Button, Dropdown } from "react-bootstrap";
import {
  FaHome,
  FaNewspaper,
  FaUsers,
  FaComments,
  FaMicrophone,
  FaBullhorn,
  FaUser,
  FaSignInAlt,
  FaUserPlus,
  FaShieldAlt,
  FaPoll,
  FaComments as FaMessenger,
  FaBell,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Navigation = () => {
  const { isAuthenticated, currentUser, isAdmin, handleLogout } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const handleNavClick = () => {
    setExpanded(false);
  };

  const navItems = [
    { path: "/", label: "Home", icon: <FaHome /> },
    { path: "/newsfeed", label: "News Feed", icon: <FaNewspaper /> },
    { path: "/community", label: "Community", icon: <FaUsers /> },
    { path: "/chat", label: "Chat", icon: <FaComments /> },
    { path: "/audio-rooms", label: "Audio Rooms", icon: <FaMicrophone /> },
    { path: "/campaigns", label: "Campaigns", icon: <FaBullhorn /> },
    { path: "/polls", label: "Polls", icon: <FaPoll /> },
  ];

  return (
    <>
      {isAuthenticated && (
        <Navbar
          bg="white"
          expand="lg"
          className="shadow-sm border-bottom"
          expanded={expanded}
          onToggle={() => setExpanded(!expanded)}
        >
          <Container>
            <Navbar.Brand
              as={Link}
              to="/"
              className="d-flex align-items-center"
            >
              <div
                className="me-2"
                style={{
                  width: "40px",
                  height: "40px",
                  background:
                    "linear-gradient(135deg, var(--kenyan-green), var(--kenyan-orange))",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                B
              </div>
              <span className="fw-bold">The Baraza</span>
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                {navItems.map((item) => (
                  <Nav.Link
                    key={item.path}
                    as={Link}
                    to={item.path}
                    className={`d-flex align-items-center ${
                      location.pathname === item.path ? "active" : ""
                    }`}
                    onClick={handleNavClick}
                  >
                    <span className="me-1">{item.icon}</span>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>

              <Nav className="ms-auto">
                {isAuthenticated ? (
                  <>
                    <Nav.Link className="d-flex align-items-center position-relative me-2">
                      <FaMessenger className="me-1" />
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.6rem" }}
                      >
                        3
                      </span>
                    </Nav.Link>
                    <Nav.Link className="d-flex align-items-center position-relative me-2">
                      <FaBell className="me-1" />
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.6rem" }}
                      >
                        5
                      </span>
                    </Nav.Link>
                    {isAdmin && (
                      <>
                        <Nav.Link
                          as={Link}
                          to="/admin"
                          className="d-flex align-items-center"
                        >
                          <FaShieldAlt className="me-1" />
                          Admin
                        </Nav.Link>
                        <Nav.Link
                          as={Link}
                          to="/profile"
                          className="d-flex align-items-center"
                        >
                          <FaUser className="me-1" />
                          Profile
                        </Nav.Link>
                      </>
                    )}
                    <Dropdown align="end">
                      <Dropdown.Toggle
                        variant="outline-primary"
                        className="d-flex align-items-center"
                      >
                        <img
                          src={
                            currentUser?.avatar ||
                            "https://picsum.photos/32/32?random=14"
                          }
                          alt="Profile"
                          className="rounded-circle me-2"
                          style={{ width: "24px", height: "24px" }}
                        />
                        {currentUser?.name || "User"}
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item as={Link} to="/profile">
                          <FaUser className="me-2" />
                          My Profile
                        </Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item onClick={handleLogout}>
                          <FaSignInAlt className="me-2" />
                          Logout
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </>
                ) : (
                  <>
                    <Button
                      as={Link}
                      to="/login"
                      variant="outline-primary"
                      className="me-2 d-flex align-items-center"
                    >
                      <FaSignInAlt className="me-1" />
                      Login
                    </Button>
                    <Button
                      as={Link}
                      to="/register"
                      variant="primary"
                      className="d-flex align-items-center"
                    >
                      <FaUserPlus className="me-1" />
                      Register
                    </Button>
                  </>
                )}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      )}
    </>
  );
};

export default Navigation;
