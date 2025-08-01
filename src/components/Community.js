import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Nav,
  Tab,
  Form,
  Modal,
  Alert,
  ListGroup,
} from "react-bootstrap";
import {
  FaBullhorn,
  FaComments,
  FaCalendar,
  FaMapMarkerAlt,
  FaUsers,
  FaThumbsUp,
  FaShare,
  FaFlag,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTree,
  FaShieldAlt,
  FaSpear,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Community = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showDiscussionModal, setShowDiscussionModal] = useState(false);
  const [activeTab, setActiveTab] = useState("announcements");

  // Mock data
  const announcements = [
    {
      id: 1,
      title: "CDF Road Construction Project",
      content:
        "Construction of the main road will begin next week. All residents are requested to cooperate.",
      author: "Chief Office",
      date: "2024-01-15",
      category: "Development",
      priority: "high",
      verified: true,
    },
    {
      id: 2,
      title: "Monthly Baraza Meeting",
      content:
        "Monthly community meeting this Saturday at 2 PM. All community members are invited.",
      author: "Village Elder",
      date: "2024-01-14",
      category: "Meeting",
      priority: "medium",
      verified: true,
    },
    {
      id: 3,
      title: "Youth Empowerment Program",
      content:
        "Applications open for the youth skills training program. Contact the youth office.",
      author: "Youth Leader",
      date: "2024-01-13",
      category: "Youth",
      priority: "normal",
      verified: false,
    },
  ];

  const discussions = [
    {
      id: 1,
      title: "Water Supply Issues",
      content:
        "Discussing the ongoing water shortage in our area and possible solutions.",
      author: "Community Member",
      date: "2024-01-15",
      replies: 12,
      likes: 8,
      category: "Infrastructure",
    },
    {
      id: 2,
      title: "Agricultural Best Practices",
      content:
        "Sharing tips and techniques for better crop yields this season.",
      author: "Farmer Group",
      date: "2024-01-14",
      replies: 5,
      likes: 15,
      category: "Agriculture",
    },
  ];

  const events = [
    {
      id: 1,
      title: "Cultural Festival",
      date: "2024-02-15",
      time: "10:00 AM",
      location: "Community Grounds",
      description:
        "Annual cultural celebration with traditional dances and food.",
      attendees: 45,
    },
    {
      id: 2,
      title: "Health Camp",
      date: "2024-01-20",
      time: "9:00 AM",
      location: "Health Center",
      description:
        "Free health checkup and consultation for all community members.",
      attendees: 23,
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      default:
        return "info";
    }
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <div className="d-flex align-items-center mb-3">
            <div className="me-3">
              <FaTree className="text-success" size={32} />
            </div>
            <div>
              <h2 className="mb-0">Community Baraza</h2>
              <p className="text-muted mb-0">
                Connect, discuss, and grow together
              </p>
            </div>
          </div>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card>
            <Card.Header>
              <Nav
                variant="tabs"
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
              >
                <Nav.Item>
                  <Nav.Link
                    eventKey="announcements"
                    className="d-flex align-items-center"
                  >
                    <FaBullhorn className="me-2" />
                    Announcements
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    eventKey="discussions"
                    className="d-flex align-items-center"
                  >
                    <FaComments className="me-2" />
                    Discussions
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    eventKey="events"
                    className="d-flex align-items-center"
                  >
                    <FaCalendar className="me-2" />
                    Events
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Header>
            <Card.Body>
              {activeTab === "announcements" && (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Official Announcements</h5>
                    {isAdmin && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setShowAnnouncementModal(true)}
                      >
                        <FaPlus className="me-1" />
                        New Announcement
                      </Button>
                    )}
                  </div>

                  {announcements.map((announcement) => (
                    <Card
                      key={announcement.id}
                      className="mb-3 border-start border-4 border-primary"
                    >
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            <h6 className="mb-1">
                              {announcement.title}
                              {announcement.verified && (
                                <Badge bg="success" className="ms-2">
                                  <FaShieldAlt className="me-1" />
                                  Verified
                                </Badge>
                              )}
                            </h6>
                            <p className="text-muted mb-2">
                              {announcement.content}
                            </p>
                            <div className="d-flex align-items-center">
                              <small className="text-muted me-3">
                                By {announcement.author}
                              </small>
                              <small className="text-muted me-3">
                                {announcement.date}
                              </small>
                              <Badge
                                bg={getPriorityColor(announcement.priority)}
                              >
                                {announcement.priority}
                              </Badge>
                            </div>
                          </div>
                          {isAdmin && (
                            <div>
                              <Button
                                size="sm"
                                variant="outline-primary"
                                className="me-1"
                              >
                                <FaEdit />
                              </Button>
                              <Button size="sm" variant="outline-danger">
                                <FaTrash />
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="d-flex align-items-center">
                          <Button
                            size="sm"
                            variant="outline-primary"
                            className="me-2"
                          >
                            <FaThumbsUp className="me-1" />
                            Like
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-secondary"
                            className="me-2"
                          >
                            <FaShare className="me-1" />
                            Share
                          </Button>
                          <Button size="sm" variant="outline-warning">
                            <FaFlag className="me-1" />
                            Report
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === "discussions" && (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Community Discussions</h5>
                    {isAuthenticated && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setShowDiscussionModal(true)}
                      >
                        <FaPlus className="me-1" />
                        Start Discussion
                      </Button>
                    )}
                  </div>

                  {discussions.map((discussion) => (
                    <Card key={discussion.id} className="mb-3">
                      <Card.Body>
                        <h6 className="mb-2">{discussion.title}</h6>
                        <p className="text-muted mb-2">{discussion.content}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <small className="text-muted me-3">
                              By {discussion.author}
                            </small>
                            <small className="text-muted me-3">
                              {discussion.date}
                            </small>
                            <Badge bg="info">{discussion.category}</Badge>
                          </div>
                          <div className="d-flex align-items-center">
                            <span className="me-3">
                              <FaComments className="me-1" />
                              {discussion.replies} replies
                            </span>
                            <span className="me-3">
                              <FaThumbsUp className="me-1" />
                              {discussion.likes} likes
                            </span>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === "events" && (
                <div>
                  <h5>Upcoming Events</h5>

                  {events.map((event) => (
                    <Card key={event.id} className="mb-3">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h6 className="mb-2">{event.title}</h6>
                            <p className="text-muted mb-2">
                              {event.description}
                            </p>
                            <div className="d-flex align-items-center">
                              <FaCalendar className="me-2 text-primary" />
                              <span className="me-3">
                                {event.date} at {event.time}
                              </span>
                              <FaMapMarkerAlt className="me-2 text-danger" />
                              <span className="me-3">{event.location}</span>
                              <FaUsers className="me-2 text-success" />
                              <span>{event.attendees} attending</span>
                            </div>
                          </div>
                          <Button variant="outline-primary" size="sm">
                            RSVP
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="mb-3">
            <Card.Header>
              <h6 className="mb-0">Community Stats</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Total Members</span>
                <strong>1,247</strong>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Active Today</span>
                <strong>89</strong>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Discussions</span>
                <strong>156</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span>Events This Month</span>
                <strong>8</strong>
              </div>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h6 className="mb-0">Quick Actions</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" size="sm">
                  <FaCalendar className="me-2" />
                  View Calendar
                </Button>
                <Button variant="outline-success" size="sm">
                  <FaUsers className="me-2" />
                  Join Group
                </Button>
                <Button variant="outline-info" size="sm">
                  <FaMapMarkerAlt className="me-2" />
                  Find Services
                </Button>
                <Button variant="outline-warning" size="sm">
                  <FaFlag className="me-2" />
                  Report Issue
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Announcement Modal */}
      <Modal
        show={showAnnouncementModal}
        onHide={() => setShowAnnouncementModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Create New Announcement</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter announcement title"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Content</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Enter announcement content"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select>
                <option>Development</option>
                <option>Meeting</option>
                <option>Youth</option>
                <option>Health</option>
                <option>Emergency</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select>
                <option>normal</option>
                <option>medium</option>
                <option>high</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check type="checkbox" label="Send push notification" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowAnnouncementModal(false)}
          >
            Cancel
          </Button>
          <Button variant="primary">Publish Announcement</Button>
        </Modal.Footer>
      </Modal>

      {/* Discussion Modal */}
      <Modal
        show={showDiscussionModal}
        onHide={() => setShowDiscussionModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Start New Discussion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" placeholder="Enter discussion title" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Content</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Enter your discussion topic"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select>
                <option>General</option>
                <option>Infrastructure</option>
                <option>Agriculture</option>
                <option>Health</option>
                <option>Education</option>
                <option>Youth</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowDiscussionModal(false)}
          >
            Cancel
          </Button>
          <Button variant="primary">Start Discussion</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Community;
