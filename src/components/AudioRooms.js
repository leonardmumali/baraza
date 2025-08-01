import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Modal,
  Form,
  ListGroup,
  Dropdown,
  Alert,
} from "react-bootstrap";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaUsers,
  FaHandRaise,
  FaCrown,
  FaVolumeUp,
  FaVolumeMute,
  FaUserTimes,
  FaEllipsisV,
  FaUserClock,
  FaUserShield,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const AudioRooms = () => {
  const { currentUser } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const audioRooms = [
    {
      id: 1,
      title: "Community Development Discussion",
      host: "Sarah Muthoni",
      hostId: "host1",
      participants: 45,
      maxParticipants: 200,
      isLive: true,
      topic:
        "Discussing upcoming community projects and development initiatives",
      speakers: ["Sarah Muthoni", "James Kiprop", "Mary Wanjiku"],
      listeners: 42,
      category: "Community Development",
    },
    {
      id: 2,
      title: "Youth Empowerment Forum",
      host: "John Kamau",
      hostId: "host2",
      participants: 78,
      maxParticipants: 150,
      isLive: true,
      topic: "Youth opportunities and skill development programs",
      speakers: ["John Kamau", "Grace Wambui", "Peter Otieno"],
      listeners: 75,
      category: "Youth",
    },
    {
      id: 3,
      title: "Local Politics Roundtable",
      host: "David Ochieng",
      hostId: "host3",
      participants: 156,
      maxParticipants: 500,
      isLive: false,
      topic: "Upcoming elections and candidate platforms",
      speakers: ["David Ochieng"],
      listeners: 0,
      category: "Politics",
    },
  ];

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Audio Rooms</h2>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
              className="d-flex align-items-center"
            >
              <FaMicrophone className="me-2" />
              Create Room
            </Button>
          </div>

          <Row>
            {audioRooms.map((room) => (
              <Col lg={6} key={room.id} className="mb-4">
                <Card className="audio-room h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <Card.Title className="h6 mb-1">
                          {room.title}
                        </Card.Title>
                        <small className="text-muted">
                          Hosted by {room.host}
                        </small>
                      </div>
                      <Badge bg={room.isLive ? "danger" : "secondary"}>
                        {room.isLive ? "LIVE" : "SCHEDULED"}
                      </Badge>
                    </div>

                    <p className="small mb-3">{room.topic}</p>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex align-items-center">
                        <FaUsers className="me-2" />
                        <small>
                          {room.participants}/{room.maxParticipants}{" "}
                          participants
                        </small>
                      </div>
                      <div className="d-flex gap-2">
                        <small>{room.speakers.length} speakers</small>
                        <small>{room.listeners} listeners</small>
                      </div>
                    </div>

                    <div className="participants mb-3">
                      <small className="text-muted mb-2 d-block">
                        Speakers:
                      </small>
                      <div className="d-flex flex-wrap gap-2">
                        {room.speakers.map((speaker, index) => (
                          <div key={index} className="participant">
                            {speaker.charAt(0)}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      {room.isLive ? (
                        <Button
                          variant="outline-light"
                          size="sm"
                          onClick={() => console.log("Join room:", room.id)}
                        >
                          Join Room
                        </Button>
                      ) : (
                        <Button variant="outline-light" size="sm" disabled>
                          Scheduled for later
                        </Button>
                      )}
                    </div>
                  </Card.Body>

                  {/* Quick Actions Icons on top of cards */}
                  <div className="position-absolute top-0 end-0 m-2">
                    <div className="d-flex gap-1">
                      <Button
                        variant="light"
                        size="sm"
                        className="rounded-circle"
                        style={{ width: "32px", height: "32px", padding: "0" }}
                        title="Schedule Room"
                      >
                        <FaUserClock size={12} />
                      </Button>
                      <Button
                        variant="light"
                        size="sm"
                        className="rounded-circle"
                        style={{ width: "32px", height: "32px", padding: "0" }}
                        title="View History"
                      >
                        <FaUserShield size={12} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Create Room Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Audio Room</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Room Title</Form.Label>
              <Form.Control type="text" placeholder="Enter room title" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Topic</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="What will you discuss?"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select>
                <option value="">Select category</option>
                <option value="community">Community Development</option>
                <option value="youth">Youth</option>
                <option value="politics">Politics</option>
                <option value="education">Education</option>
                <option value="health">Health</option>
                <option value="business">Business</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Max Participants</Form.Label>
              <Form.Select>
                <option value="10">10</option>
                <option value="30">30</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="200">200</option>
                <option value="500">500</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Allow participants to request to speak"
                defaultChecked
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">Create Room</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AudioRooms;
