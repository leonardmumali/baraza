import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaComments,
  FaMicrophone,
  FaBullhorn,
  FaArrowRight,
  FaStar,
  FaPlay,
  FaUserFriends,
  FaPlus,
  FaUserTie,
  FaStore,
  FaPoll,
} from "react-icons/fa";

const Home = () => {
  const latestUpdates = [
    {
      id: 1,
      title: "Community Meeting: Road Construction Project",
      excerpt:
        "Join us this Saturday for a discussion about the upcoming road construction project in our area.",
      author: "Sarah Muthoni",
      date: "2 hours ago",
      category: "Announcement",
      urgent: true,
    },
    {
      id: 2,
      title: "Youth Empowerment Program Launch",
      excerpt:
        "We are excited to announce the launch of our youth empowerment program starting next month.",
      author: "James Kiprop",
      date: "1 day ago",
      category: "Program",
      urgent: false,
    },
    {
      id: 3,
      title: "Local Elections: Candidate Forum",
      excerpt:
        "Meet the candidates running for local office in our upcoming community forum.",
      author: "Mary Wanjiku",
      date: "3 days ago",
      category: "Campaign",
      urgent: true,
    },
  ];

  const activeRoomsStats = {
    liveRooms: 2,
    totalParticipants: 279,
    yourRooms: 0,
  };

  const quickActions = [
    {
      id: 1,
      title: "Create Room",
      icon: <FaPlus />,
      variant: "primary",
      link: "/audio-rooms",
    },
    {
      id: 2,
      title: "Join Room",
      icon: <FaPlay />,
      variant: "success",
      link: "/audio-rooms",
    },
    {
      id: 3,
      title: "View All",
      icon: <FaUserFriends />,
      variant: "outline-primary",
      link: "/audio-rooms",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="py-5"
        style={{
          background:
            "linear-gradient(135deg, var(--kenyan-green), var(--kenyan-orange))",
          color: "white",
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">Welcome to The Baraza</h1>
              <p className="lead mb-4">
                Empowering local communities in Kenya through meaningful
                discussions, democratic participation, and community engagement.
                Join us in building a stronger, more connected community.
              </p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/community" size="lg" variant="light">
                  Explore Community
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  size="lg"
                  variant="outline-light"
                >
                  Join Now
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div className="position-relative">
                <div
                  className="rounded-circle mx-auto"
                  style={{
                    width: "300px",
                    height: "300px",
                    background: "rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "120px",
                    fontWeight: "bold",
                  }}
                >
                  B
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Active Rooms Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Active Rooms</h3>
                <Button
                  as={Link}
                  to="/audio-rooms"
                  variant="outline-primary"
                  size="sm"
                >
                  View All <FaArrowRight className="ms-1" />
                </Button>
              </div>

              <Row>
                <Col md={4} className="mb-3">
                  <Card className="text-center h-100">
                    <Card.Body>
                      <div className="mb-3">
                        <FaPlay size={32} className="text-success" />
                      </div>
                      <h4 className="mb-2">{activeRoomsStats.liveRooms}</h4>
                      <p className="text-muted mb-0">Live Rooms</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4} className="mb-3">
                  <Card className="text-center h-100">
                    <Card.Body>
                      <div className="mb-3">
                        <FaUserFriends size={32} className="text-primary" />
                      </div>
                      <h4 className="mb-2">
                        {activeRoomsStats.totalParticipants}
                      </h4>
                      <p className="text-muted mb-0">Total Participants</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4} className="mb-3">
                  <Card className="text-center h-100">
                    <Card.Body>
                      <div className="mb-3">
                        <FaMicrophone size={32} className="text-warning" />
                      </div>
                      <h4 className="mb-2">{activeRoomsStats.yourRooms}</h4>
                      <p className="text-muted mb-0">Your Rooms</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>

            <Col lg={4}>
              <div className="sidebar">
                <h4 className="mb-4">Quick Actions</h4>
                <div className="d-grid gap-2">
                  {quickActions.map((action) => (
                    <Button
                      key={action.id}
                      as={Link}
                      to={action.link}
                      variant={action.variant}
                      size="sm"
                      className="d-flex align-items-center justify-content-center"
                    >
                      {action.icon}
                      <span className="ms-2">{action.title}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Content */}
      <section className="py-5 bg-light">
        <Container fluid>
          <Row>
            {/* Left Sidebar */}
            <Col lg={3} className="d-none d-lg-block">
              <div className="position-sticky" style={{ top: "20px" }}>
                <Card className="mb-3">
                  <Card.Header>
                    <h6 className="mb-0">Quick Actions</h6>
                  </Card.Header>
                  <Card.Body className="p-0">
                    <div className="d-grid gap-2 p-3">
                      {quickActions.map((action) => (
                        <Button
                          key={action.id}
                          as={Link}
                          to={action.link}
                          variant={action.variant}
                          size="sm"
                          className="d-flex align-items-center justify-content-center"
                        >
                          {action.icon}
                          <span className="ms-2">{action.title}</span>
                        </Button>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>

            {/* Main Content */}
            <Col lg={6}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Latest Community Updates</h3>
                <Button
                  as={Link}
                  to="/community"
                  variant="outline-primary"
                  size="sm"
                >
                  View All <FaArrowRight className="ms-1" />
                </Button>
              </div>

              {latestUpdates.map((post) => (
                <Card
                  key={post.id}
                  className={`post-card ${post.urgent ? "urgent" : ""} mb-3`}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Badge
                        bg={post.urgent ? "danger" : "primary"}
                        className="mb-2"
                      >
                        {post.category}
                      </Badge>
                      <small className="text-muted">{post.date}</small>
                    </div>
                    <Card.Title className="h6 mb-2">{post.title}</Card.Title>
                    <Card.Text className="text-muted small mb-2">
                      {post.excerpt}
                    </Card.Text>
                    <div className="d-flex align-items-center">
                      <img
                        src="https://picsum.photos/24/24?random=27"
                        alt="Author"
                        className="rounded-circle me-2"
                        style={{ width: "24px", height: "24px" }}
                      />
                      <small className="text-muted">{post.author}</small>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </Col>

            {/* Right Sidebar */}
            <Col lg={3} className="d-none d-lg-block">
              <div className="position-sticky" style={{ top: "20px" }}>
                <Card className="mb-3">
                  <Card.Header>
                    <h6 className="mb-0">Platform Features</h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <FaComments className="me-2 text-primary" />
                        <span className="small">Community Discussions</span>
                      </div>
                      <small className="text-muted">
                        Engage in meaningful conversations with your neighbors
                      </small>
                    </div>
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <FaMicrophone className="me-2 text-secondary" />
                        <span className="small">Audio Rooms</span>
                      </div>
                      <small className="text-muted">
                        Join live audio discussions about community matters
                      </small>
                    </div>
                    <div>
                      <div className="d-flex align-items-center mb-2">
                        <FaBullhorn className="me-2 text-danger" />
                        <span className="small">Political Campaigns</span>
                      </div>
                      <small className="text-muted">
                        Connect with political candidates and participate in
                        democracy
                      </small>
                    </div>
                  </Card.Body>
                </Card>

                <Card>
                  <Card.Header>
                    <h6 className="mb-0">Quick Links</h6>
                  </Card.Header>
                  <Card.Body className="p-0">
                    <div className="list-group list-group-flush">
                      <Link
                        to="/active-campaigns"
                        className="list-group-item list-group-item-action d-flex align-items-center"
                      >
                        <FaBullhorn className="me-2 text-primary" />
                        Active Campaigns
                      </Link>
                      <Link
                        to="/jobs"
                        className="list-group-item list-group-item-action d-flex align-items-center"
                      >
                        <FaUserTie className="me-2 text-success" />
                        Job Opportunities
                      </Link>
                      <Link
                        to="/marketplace"
                        className="list-group-item list-group-item-action d-flex align-items-center"
                      >
                        <FaStore className="me-2 text-warning" />
                        Marketplace
                      </Link>
                      <Link
                        to="/polls"
                        className="list-group-item list-group-item-action d-flex align-items-center"
                      >
                        <FaPoll className="me-2 text-info" />
                        Community Polls
                      </Link>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Platform Features</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center">
                <Card.Body>
                  <div className="mb-3">
                    <FaComments size={48} className="text-primary" />
                  </div>
                  <Card.Title>Community Discussions</Card.Title>
                  <Card.Text>
                    Engage in meaningful conversations with your neighbors about
                    local issues, community projects, and important
                    announcements.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 text-center">
                <Card.Body>
                  <div className="mb-3">
                    <FaMicrophone size={48} className="text-secondary" />
                  </div>
                  <Card.Title>Audio Rooms</Card.Title>
                  <Card.Text>
                    Join live audio discussions similar to Twitter Spaces. Host
                    or participate in real-time conversations about community
                    matters.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 text-center">
                <Card.Body>
                  <div className="mb-3">
                    <FaBullhorn size={48} className="text-danger" />
                  </div>
                  <Card.Title>Political Campaigns</Card.Title>
                  <Card.Text>
                    Connect with political candidates, learn about their
                    platforms, and participate in democratic processes at the
                    local level.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
