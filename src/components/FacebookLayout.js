import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  ListGroup,
  Badge,
  Button,
} from "react-bootstrap";
import {
  FaUserFriends,
  FaUsers,
  FaStore,
  FaBirthdayCake,
  FaUserPlus,
  FaCircle,
  FaEllipsisH,
  FaHashtag,
  FaChartBar,
  FaNewspaper,
  FaPoll,
  FaSun,
  FaMoon,
  FaTachometerAlt,
  FaComments,
  FaMicrophone,
  FaBullhorn,
  FaUser,
  FaUserTie,
} from "react-icons/fa";

const FacebookLayout = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Toggle dark/light mode
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Apply theme to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  // Navigation items for header
  const headerNavItems = [
    {
      path: "/newsfeed",
      label: "News Feed",
      icon: <FaNewspaper />,
      badge: null,
    },
    { path: "/community", label: "Community", icon: <FaUsers />, badge: null },
    { path: "/chat", label: "Chat", icon: <FaComments />, badge: 3 },
    {
      path: "/audio-rooms",
      label: "Audio Rooms",
      icon: <FaMicrophone />,
      badge: null,
    },
    {
      path: "/campaigns",
      label: "Campaigns",
      icon: <FaBullhorn />,
      badge: null,
    },
    { path: "/polls", label: "Polls", icon: <FaPoll />, badge: 5 },
    {
      path: "/marketplace",
      label: "Marketplace",
      icon: <FaStore />,
      badge: null,
    },
    { path: "/jobs", label: "Jobs", icon: <FaUserTie />, badge: null },
    {
      path: "/active-campaigns",
      label: "Active Campaigns",
      icon: <FaBullhorn />,
      badge: null,
    },
  ];

  const handleHeaderNavClick = (path) => {
    navigate(path);
  };

  // Mock data for left sidebar
  const leftSidebarItems = [
    {
      id: 1,
      title: "Friends",
      icon: <FaUserFriends />,
      count: 156,
      active: false,
    },
    {
      id: 2,
      title: "Groups",
      icon: <FaUsers />,
      count: 23,
      active: false,
    },
    {
      id: 3,
      title: "Marketplace",
      icon: <FaStore />,
      count: 8,
      active: false,
    },
    {
      id: 4,
      title: "Birthdays",
      icon: <FaBirthdayCake />,
      count: 3,
      active: false,
    },
  ];

  // Mock data for friend requests
  const friendRequests = [
    {
      id: 1,
      name: "Sarah Muthoni",
      avatar: "https://picsum.photos/40/40?random=20",
      mutual: 5,
    },
    {
      id: 2,
      name: "James Kiprop",
      avatar: "https://picsum.photos/40/40?random=21",
      mutual: 12,
    },
    {
      id: 3,
      name: "Mary Wanjiku",
      avatar: "https://picsum.photos/40/40?random=22",
      mutual: 8,
    },
  ];

  // Mock data for online contacts
  const onlineContacts = [
    {
      id: 1,
      name: "John Doe",
      avatar: "https://picsum.photos/40/40?random=23",
      status: "online",
      lastSeen: "2 min ago",
    },
    {
      id: 2,
      name: "Jane Smith",
      avatar: "https://picsum.photos/40/40?random=24",
      status: "online",
      lastSeen: "5 min ago",
    },
    {
      id: 3,
      name: "Mike Johnson",
      avatar: "https://picsum.photos/40/40?random=25",
      status: "online",
      lastSeen: "10 min ago",
    },
    {
      id: 4,
      name: "Grace Wambui",
      avatar: "https://picsum.photos/40/40?random=26",
      status: "online",
      lastSeen: "15 min ago",
    },
  ];

  // Mock data for trending topics
  const trendingTopics = [
    { name: "#CommunityDevelopment", posts: 45 },
    { name: "#YouthEmpowerment", posts: 32 },
    { name: "#LocalPolitics", posts: 28 },
    { name: "#Infrastructure", posts: 23 },
    { name: "#Education", posts: 19 },
  ];

  // Mock data for quick stats
  const quickStats = {
    totalPosts: 1247,
    todayPosts: 12,
    activeUsers: 234,
    totalPolls: 1896,
    activeVoters: 45234,
    userVotes: 3,
  };

  return (
    <Container fluid>
      {/* Header with Navigation and Theme Toggle */}
      <Row className="mb-3">
        <Col>
          <div className="d-flex justify-content-between align-items-center py-2">
            <div className="d-flex gap-2">
              {headerNavItems.map((item) => (
                <Button
                  key={item.path}
                  variant={
                    location.pathname === item.path
                      ? "primary"
                      : "outline-primary"
                  }
                  size="sm"
                  className="d-flex align-items-center position-relative"
                  onClick={() => handleHeaderNavClick(item.path)}
                  style={{
                    borderRadius: "20px",
                    padding: "8px 16px",
                  }}
                >
                  {item.icon}
                  <span className="ms-1">{item.label}</span>
                  {item.badge && (
                    <Badge
                      bg="danger"
                      className="position-absolute top-0 start-100 translate-middle rounded-pill"
                      style={{ fontSize: "0.6rem" }}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
            <div className="d-flex gap-2">
              <Button
                variant="outline-secondary"
                size="sm"
                className="d-flex align-items-center position-relative"
                style={{
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  padding: "0",
                }}
              >
                <FaBullhorn />
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: "0.6rem" }}
                >
                  8
                </span>
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                className="d-flex align-items-center"
                style={{
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  padding: "0",
                }}
                onClick={() => navigate("/")}
              >
                <FaTachometerAlt />
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={toggleTheme}
                className="d-flex align-items-center"
                style={{
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  padding: "0",
                }}
              >
                {isDarkMode ? <FaSun /> : <FaMoon />}
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      <Row>
        {/* Left Sidebar */}
        <Col lg={3} className="d-none d-lg-block">
          <div className="position-sticky" style={{ top: "20px" }}>
            <Card className="mb-3">
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {leftSidebarItems.map((item) => (
                    <ListGroup.Item
                      key={item.id}
                      className={`d-flex align-items-center justify-content-between p-3 ${
                        item.active ? "bg-light" : ""
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        item.path && handleHeaderNavClick(item.path)
                      }
                    >
                      <div className="d-flex align-items-center">
                        <span className="me-3 text-primary">{item.icon}</span>
                        <span className="fw-medium">{item.title}</span>
                      </div>
                      {item.count !== null && (
                        <Badge bg="secondary" className="rounded-pill">
                          {item.count}
                        </Badge>
                      )}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <h6 className="mb-0">Your Shortcuts</h6>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  <ListGroup.Item className="d-flex align-items-center p-3">
                    <img
                      src="https://picsum.photos/32/32?random=27"
                      alt="Shortcut"
                      className="rounded me-3"
                      style={{ width: "32px", height: "32px" }}
                    />
                    <span>Community Development</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex align-items-center p-3">
                    <img
                      src="https://picsum.photos/32/32?random=28"
                      alt="Shortcut"
                      className="rounded me-3"
                      style={{ width: "32px", height: "32px" }}
                    />
                    <span>Youth Empowerment</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex align-items-center p-3">
                    <img
                      src="https://picsum.photos/32/32?random=29"
                      alt="Shortcut"
                      className="rounded me-3"
                      style={{ width: "32px", height: "32px" }}
                    />
                    <span>Local Business</span>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </div>
        </Col>

        {/* Main Content */}
        <Col lg={6}>{children}</Col>

        {/* Right Sidebar */}
        <Col lg={3} className="d-none d-lg-block">
          <div className="position-sticky" style={{ top: "20px" }}>
            {/* Categories */}
            <Card className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Categories</h6>
                <Button variant="link" className="p-0 text-decoration-none">
                  <FaEllipsisH />
                </Button>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span className="fw-medium">All Posts</span>
                    <Badge bg="primary" className="rounded-pill">
                      3
                    </Badge>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span>Community</span>
                    <Badge bg="secondary" className="rounded-pill">
                      1
                    </Badge>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span>Youth</span>
                    <Badge bg="secondary" className="rounded-pill">
                      1
                    </Badge>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span>Announcements</span>
                    <Badge bg="secondary" className="rounded-pill">
                      1
                    </Badge>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span>Politics</span>
                    <Badge bg="secondary" className="rounded-pill">
                      0
                    </Badge>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center p-3">
                    <span>Development</span>
                    <Badge bg="secondary" className="rounded-pill">
                      0
                    </Badge>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Friend Requests */}
            <Card className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Friend Requests</h6>
                <Button variant="link" className="p-0 text-decoration-none">
                  <FaEllipsisH />
                </Button>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {friendRequests.map((request) => (
                    <ListGroup.Item key={request.id} className="p-3">
                      <div className="d-flex align-items-center mb-2">
                        <img
                          src={request.avatar}
                          alt={request.name}
                          className="rounded-circle me-3"
                          style={{ width: "40px", height: "40px" }}
                        />
                        <div className="flex-grow-1">
                          <div className="fw-medium">{request.name}</div>
                          <small className="text-muted">
                            {request.mutual} mutual friends
                          </small>
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          className="flex-grow-1"
                        >
                          Confirm
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          className="flex-grow-1"
                        >
                          Delete
                        </Button>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Contacts Online */}
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Contacts Online</h6>
                <Button variant="link" className="p-0 text-decoration-none">
                  <FaEllipsisH />
                </Button>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {onlineContacts.map((contact) => (
                    <ListGroup.Item key={contact.id} className="p-3">
                      <div className="d-flex align-items-center">
                        <div className="position-relative me-3">
                          <img
                            src={contact.avatar}
                            alt={contact.name}
                            className="rounded-circle"
                            style={{ width: "40px", height: "40px" }}
                          />
                          <FaCircle
                            className="position-absolute bottom-0 end-0 text-success"
                            style={{ fontSize: "12px" }}
                          />
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-medium">{contact.name}</div>
                          <small className="text-muted">
                            {contact.lastSeen}
                          </small>
                        </div>
                        <Button
                          variant="link"
                          className="p-0 text-decoration-none"
                        >
                          <FaEllipsisH />
                        </Button>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Trending Topics */}
            <Card className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Trending Topics</h6>
                <Button variant="link" className="p-0 text-decoration-none">
                  <FaEllipsisH />
                </Button>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {trendingTopics.map((topic, index) => (
                    <ListGroup.Item key={index} className="p-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <FaHashtag className="me-1 text-primary" />
                          <small>{topic.name}</small>
                        </div>
                        <Badge bg="light" text="dark">
                          {topic.posts}
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Quick Stats */}
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Quick Stats</h6>
                <Button variant="link" className="p-0 text-decoration-none">
                  <FaEllipsisH />
                </Button>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <FaNewspaper className="me-2 text-primary" />
                    <span className="small">Community</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Total Posts</span>
                    <span className="fw-bold small">
                      {quickStats.totalPosts}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Today's Posts</span>
                    <span className="fw-bold small">
                      {quickStats.todayPosts}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Active Users</span>
                    <span className="fw-bold small">
                      {quickStats.activeUsers}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="d-flex align-items-center mb-2">
                    <FaPoll className="me-2 text-success" />
                    <span className="small">Polls</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Total Polls</span>
                    <span className="fw-bold small">
                      {quickStats.totalPolls}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Active Voters</span>
                    <span className="fw-bold small">
                      {quickStats.activeVoters}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small">Your Votes</span>
                    <span className="fw-bold small">
                      {quickStats.userVotes}
                    </span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default FacebookLayout;
