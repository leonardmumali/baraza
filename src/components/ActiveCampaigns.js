import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaBullhorn,
  FaStar,
  FaArrowRight,
  FaUserFriends,
  FaChartBar,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ActiveCampaigns = () => {
  const activeCampaigns = [
    {
      id: 1,
      candidate: "John Kamau",
      position: "County Assembly Member",
      party: "Democratic Party",
      avatar: "https://picsum.photos/60/60?random=17",
      rating: 4.5,
      supporters: 234,
      location: "Nairobi County",
      endDate: "2024-03-15",
      description: "Focused on youth empowerment and community development",
    },
    {
      id: 2,
      candidate: "Grace Wambui",
      position: "Member of Parliament",
      party: "National Unity Party",
      avatar: "https://picsum.photos/60/60?random=18",
      rating: 4.2,
      supporters: 189,
      location: "Kiambu County",
      endDate: "2024-03-20",
      description:
        "Advocating for better healthcare and education infrastructure",
    },
    {
      id: 3,
      candidate: "David Ochieng",
      position: "Senator",
      party: "Progressive Party",
      avatar: "https://picsum.photos/60/60?random=19",
      rating: 4.8,
      supporters: 456,
      location: "Kisumu County",
      endDate: "2024-03-25",
      description: "Championing economic development and job creation",
    },
    {
      id: 4,
      candidate: "Sarah Muthoni",
      position: "Governor",
      party: "Reform Alliance",
      avatar: "https://picsum.photos/60/60?random=20",
      rating: 4.1,
      supporters: 123,
      location: "Nakuru County",
      endDate: "2024-03-30",
      description:
        "Promoting sustainable agriculture and environmental conservation",
    },
  ];

  const campaignStats = {
    totalCampaigns: activeCampaigns.length,
    totalSupporters: activeCampaigns.reduce(
      (sum, campaign) => sum + campaign.supporters,
      0
    ),
    activeVoters: 15420,
    upcomingElections: 3,
  };

  const recentActivities = [
    {
      id: 1,
      action: "New supporter joined",
      campaign: "John Kamau Campaign",
      time: "2 hours ago",
    },
    {
      id: 2,
      action: "Campaign event scheduled",
      campaign: "Grace Wambui Campaign",
      time: "4 hours ago",
    },
    {
      id: 3,
      action: "New endorsement received",
      campaign: "David Ochieng Campaign",
      time: "1 day ago",
    },
  ];

  return (
    <Container fluid>
      <Row>
        {/* Main Content Area */}
        <Col>
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h2 className="d-flex align-items-center">
                  <FaBullhorn className="me-2" />
                  Active Campaigns
                </h2>
                <p className="text-muted mb-0">
                  Stay informed about ongoing political campaigns and candidates
                </p>
              </div>
              <div className="d-flex gap-2">
                <Button variant="outline-primary" size="sm">
                  <FaChartBar className="me-1" />
                  Analytics
                </Button>
                <Button variant="outline-secondary" size="sm">
                  <FaCalendarAlt className="me-1" />
                  Schedule
                </Button>
              </div>
            </div>
          </div>

          {/* Campaign Stats */}
          <Row className="mb-4">
            <Col md={3} className="mb-3">
              <Card className="text-center h-100">
                <Card.Body>
                  <div className="mb-3">
                    <FaBullhorn size={32} className="text-primary" />
                  </div>
                  <h4 className="mb-2">{campaignStats.totalCampaigns}</h4>
                  <p className="text-muted mb-0">Active Campaigns</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center h-100">
                <Card.Body>
                  <div className="mb-3">
                    <FaUserFriends size={32} className="text-success" />
                  </div>
                  <h4 className="mb-2">{campaignStats.totalSupporters}</h4>
                  <p className="text-muted mb-0">Total Supporters</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center h-100">
                <Card.Body>
                  <div className="mb-3">
                    <FaChartBar size={32} className="text-warning" />
                  </div>
                  <h4 className="mb-2">{campaignStats.activeVoters}</h4>
                  <p className="text-muted mb-0">Active Voters</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center h-100">
                <Card.Body>
                  <div className="mb-3">
                    <FaCalendarAlt size={32} className="text-info" />
                  </div>
                  <h4 className="mb-2">{campaignStats.upcomingElections}</h4>
                  <p className="text-muted mb-0">Upcoming Elections</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Campaign Cards */}
          <Row>
            {activeCampaigns.map((campaign) => (
              <Col lg={6} key={campaign.id} className="mb-4">
                <Card className="h-100 campaign-card">
                  <Card.Body>
                    <div className="d-flex align-items-start mb-3">
                      <img
                        src={campaign.avatar}
                        alt={campaign.candidate}
                        className="rounded-circle me-3"
                        style={{ width: "60px", height: "60px" }}
                      />
                      <div className="flex-grow-1">
                        <h5 className="mb-1">{campaign.candidate}</h5>
                        <p className="text-muted small mb-1">
                          {campaign.position}
                        </p>
                        <p className="text-muted small mb-2">
                          {campaign.party}
                        </p>
                        <div className="d-flex align-items-center mb-2">
                          <FaMapMarkerAlt
                            className="text-muted me-1"
                            size={12}
                          />
                          <small className="text-muted">
                            {campaign.location}
                          </small>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="d-flex align-items-center mb-1">
                          <FaStar className="text-warning me-1" />
                          <span className="small fw-bold">
                            {campaign.rating}
                          </span>
                        </div>
                        <Badge bg="success" className="small">
                          {campaign.supporters} supporters
                        </Badge>
                      </div>
                    </div>

                    <p className="text-muted small mb-3">
                      {campaign.description}
                    </p>

                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        Ends: {new Date(campaign.endDate).toLocaleDateString()}
                      </small>
                      <Button
                        as={Link}
                        to={`/campaigns/${campaign.id}`}
                        variant="outline-primary"
                        size="sm"
                      >
                        View Campaign
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Load More Button */}
          <div className="text-center mt-4">
            <Button as={Link} to="/campaigns" variant="primary">
              View All Campaigns <FaArrowRight className="ms-1" />
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ActiveCampaigns;
