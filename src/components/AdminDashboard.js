import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Table,
  Alert,
} from "react-bootstrap";
import {
  FaUsers,
  FaChartBar,
  FaCog,
  FaBell,
  FaShieldAlt,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { isAdmin, currentUser } = useAuth();

  if (!isAdmin) {
    return (
      <Container>
        <Alert variant="danger">
          <h4>Access Denied</h4>
          <p>You need administrator privileges to access this page.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="d-flex align-items-center">
            <FaShieldAlt className="me-2" />
            Admin Dashboard
          </h2>
          <p className="text-muted">Welcome back, {currentUser?.name}</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaUsers className="text-primary mb-2" size={24} />
              <h4>1,247</h4>
              <p className="text-muted mb-0">Total Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaChartBar className="text-success mb-2" size={24} />
              <h4>892</h4>
              <p className="text-muted mb-0">Active Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaBell className="text-warning mb-2" size={24} />
              <h4>5</h4>
              <p className="text-muted mb-0">Pending Actions</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaCog className="text-info mb-2" size={24} />
              <h4>23</h4>
              <p className="text-muted mb-0">New Users</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Recent Users</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>John Doe</td>
                    <td>john@example.com</td>
                    <td>
                      <Badge bg="secondary">Member</Badge>
                    </td>
                    <td>
                      <Badge bg="success">Active</Badge>
                    </td>
                    <td>
                      <Button size="sm" variant="outline-primary">
                        View
                      </Button>
                    </td>
                  </tr>
                  <tr>
                    <td>Jane Smith</td>
                    <td>jane@example.com</td>
                    <td>
                      <Badge bg="info">Moderator</Badge>
                    </td>
                    <td>
                      <Badge bg="success">Active</Badge>
                    </td>
                    <td>
                      <Button size="sm" variant="outline-primary">
                        View
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card>
            <Card.Header>
              <h6 className="mb-0">Quick Actions</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" size="sm">
                  Create Announcement
                </Button>
                <Button variant="outline-success" size="sm">
                  Create Poll
                </Button>
                <Button variant="outline-info" size="sm">
                  Schedule Event
                </Button>
                <Button variant="outline-warning" size="sm">
                  Manage Users
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
