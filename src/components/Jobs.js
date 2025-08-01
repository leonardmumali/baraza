import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Form,
} from "react-bootstrap";
import {
  FaUserTie,
  FaSearch,
  FaMapMarkerAlt,
  FaClock,
  FaBuilding,
} from "react-icons/fa";

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Kenya",
      location: "Nairobi, Westlands",
      type: "Full-time",
      salary: "150,000 - 250,000 KES",
      postedDate: "2 hours ago",
      urgent: true,
    },
    {
      id: 2,
      title: "Marketing Manager",
      company: "Growth Solutions Ltd",
      location: "Mombasa, Nyali",
      type: "Full-time",
      salary: "120,000 - 180,000 KES",
      postedDate: "1 day ago",
      urgent: false,
    },
    {
      id: 3,
      title: "Agricultural Extension Officer",
      company: "FarmConnect Kenya",
      location: "Nakuru, Rongai",
      type: "Full-time",
      salary: "80,000 - 120,000 KES",
      postedDate: "3 days ago",
      urgent: false,
    },
  ];

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="d-flex align-items-center">
                <FaUserTie className="me-2" />
                Jobs
              </h2>
              <p className="text-muted mb-0">
                Find your next career opportunity
              </p>
            </div>
            <Button variant="primary">Post Job</Button>
          </div>

          <Card className="mb-4">
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Search Jobs</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Job title, company, or keywords..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Category</Form.Label>
                    <Form.Select>
                      <option>All Categories</option>
                      <option>Technology</option>
                      <option>Marketing</option>
                      <option>Agriculture</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Location</Form.Label>
                    <Form.Select>
                      <option>All Locations</option>
                      <option>Nairobi</option>
                      <option>Mombasa</option>
                      <option>Kisumu</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Row>
            {jobs.map((job) => (
              <Col lg={6} key={job.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex align-items-start mb-3">
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <Card.Title className="h6 mb-1">
                              {job.title}
                            </Card.Title>
                            <div className="d-flex align-items-center mb-1">
                              <FaBuilding className="text-muted me-1" />
                              <small className="text-muted">
                                {job.company}
                              </small>
                            </div>
                          </div>
                          {job.urgent && <Badge bg="danger">Urgent</Badge>}
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <FaMapMarkerAlt className="text-muted me-1" />
                          <small className="text-muted me-3">
                            {job.location}
                          </small>
                          <FaClock className="text-muted me-1" />
                          <small className="text-muted">{job.postedDate}</small>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <Badge bg="info">{job.type}</Badge>
                      <div className="fw-bold text-primary">{job.salary}</div>
                    </div>

                    <div className="d-flex gap-2">
                      <Button variant="primary" size="sm">
                        Apply Now
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        View Details
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Jobs;
