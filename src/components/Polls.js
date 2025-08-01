import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  ProgressBar,
  ListGroup,
  Nav,
  Tab,
  Form,
  Modal,
  Alert,
  Dropdown,
} from "react-bootstrap";
import {
  FaPoll,
  FaVoteYea,
  FaUserTie,
  FaChartBar,
  FaUsers,
  FaStar,
  FaThumbsUp,
  FaThumbsDown,
  FaShare,
  FaComment,
  FaEye,
  FaFilter,
  FaSort,
  FaSearch,
  FaFlag,
  FaCrown,
  FaUserShield,
  FaUserGraduate,
  FaUserFriends,
  FaUserCheck,
  FaUserClock,
  FaUserTimes,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Polls = () => {
  const { currentUser } = useAuth();
  const [selectedPosition, setSelectedPosition] = useState("presidential");
  const [selectedRegion, setSelectedRegion] = useState("national");
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("all");

  // Political positions hierarchy
  const positions = [
    {
      id: "presidential",
      name: "Presidential",
      level: 1,
      icon: <FaCrown />,
      description: "President of the Republic of Kenya",
      totalCandidates: 4,
      activePolls: 12,
    },
    {
      id: "senator",
      name: "Senator",
      level: 2,
      icon: <FaUserShield />,
      description: "County Senator",
      totalCandidates: 47,
      activePolls: 47,
    },
    {
      id: "governor",
      name: "Governor",
      level: 2,
      icon: <FaUserGraduate />,
      description: "County Governor",
      totalCandidates: 47,
      activePolls: 47,
    },
    {
      id: "women-rep",
      name: "Women Representative",
      level: 3,
      icon: <FaUserFriends />,
      description: "County Women Representative",
      totalCandidates: 47,
      activePolls: 47,
    },
    {
      id: "mp",
      name: "Member of Parliament",
      level: 4,
      icon: <FaUserCheck />,
      description: "Constituency Member of Parliament",
      totalCandidates: 290,
      activePolls: 290,
    },
    {
      id: "mca",
      name: "Member of County Assembly",
      level: 5,
      icon: <FaUserClock />,
      description: "Ward Member of County Assembly",
      totalCandidates: 1450,
      activePolls: 1450,
    },
  ];

  // Mock candidates data
  const candidates = {
    presidential: [
      {
        id: 1,
        name: "William Ruto",
        party: "United Democratic Alliance (UDA)",
        avatar: "https://picsum.photos/80/80?random=1",
        votes: 45,
        percentage: 45,
        manifesto:
          "Bottom-up economic model, youth empowerment, agriculture transformation",
        experience: "Deputy President (2013-2022), Minister of Agriculture",
        education: "PhD in Plant Ecology, University of Nairobi",
        age: 55,
        region: "Rift Valley",
        endorsements: 234,
        rating: 4.2,
        isLeading: true,
      },
      {
        id: 2,
        name: "Raila Odinga",
        party: "Azimio La Umoja",
        avatar: "https://picsum.photos/80/80?random=2",
        votes: 38,
        percentage: 38,
        manifesto:
          "Social democracy, infrastructure development, unity government",
        experience: "Prime Minister (2008-2013), Opposition Leader",
        education:
          "MSc in Mechanical Engineering, Technical University of East Germany",
        age: 77,
        region: "Nyanza",
        endorsements: 189,
        rating: 4.0,
        isLeading: false,
      },
      {
        id: 3,
        name: "George Wajackoyah",
        party: "Roots Party",
        avatar: "https://picsum.photos/80/80?random=3",
        votes: 12,
        percentage: 12,
        manifesto:
          "Legalization of marijuana, youth employment, anti-corruption",
        experience: "Lawyer, Academic",
        education: "PhD in Law, University of London",
        age: 62,
        region: "Western",
        endorsements: 67,
        rating: 3.8,
        isLeading: false,
      },
      {
        id: 4,
        name: "David Mwaure",
        party: "Agano Party",
        avatar: "https://picsum.photos/80/80?random=4",
        votes: 5,
        percentage: 5,
        manifesto: "Christian values, family unity, economic stability",
        experience: "Lawyer, Businessman",
        education: "LLB, University of Nairobi",
        age: 58,
        region: "Central",
        endorsements: 34,
        rating: 3.5,
        isLeading: false,
      },
    ],
    senator: [
      {
        id: 1,
        name: "Johnson Sakaja",
        party: "United Democratic Alliance (UDA)",
        avatar: "https://picsum.photos/80/80?random=5",
        votes: 52,
        percentage: 52,
        manifesto: "Youth empowerment, county development, service delivery",
        experience: "Nairobi Governor, Former Senator",
        education: "Bachelor's in Economics, University of Nairobi",
        age: 37,
        region: "Nairobi",
        endorsements: 156,
        rating: 4.3,
        isLeading: true,
      },
      {
        id: 2,
        name: "Edwin Sifuna",
        party: "Azimio La Umoja",
        avatar: "https://picsum.photos/80/80?random=6",
        votes: 48,
        percentage: 48,
        manifesto: "Social justice, county autonomy, grassroots development",
        experience: "Lawyer, Political Activist",
        education: "LLB, University of Nairobi",
        age: 42,
        region: "Nairobi",
        endorsements: 134,
        rating: 4.1,
        isLeading: false,
      },
    ],
    governor: [
      {
        id: 1,
        name: "Anne Waiguru",
        party: "United Democratic Alliance (UDA)",
        avatar: "https://picsum.photos/80/80?random=7",
        votes: 58,
        percentage: 58,
        manifesto:
          "Agriculture transformation, youth employment, infrastructure",
        experience: "Current Governor, Former CS Devolution",
        education: "MBA, University of Nairobi",
        age: 49,
        region: "Kirinyaga",
        endorsements: 178,
        rating: 4.4,
        isLeading: true,
      },
      {
        id: 2,
        name: "Martha Karua",
        party: "Azimio La Umoja",
        avatar: "https://picsum.photos/80/80?random=8",
        votes: 42,
        percentage: 42,
        manifesto: "Anti-corruption, women empowerment, social justice",
        experience: "Former Justice Minister, Lawyer",
        education: "LLB, University of Nairobi",
        age: 65,
        region: "Kirinyaga",
        endorsements: 145,
        rating: 4.2,
        isLeading: false,
      },
    ],
  };

  const currentPosition = positions.find((p) => p.id === selectedPosition);
  const currentCandidates = candidates[selectedPosition] || [];

  const handleVote = (candidate) => {
    setSelectedCandidate(candidate);
    setShowVoteModal(true);
  };

  const handleConfirmVote = () => {
    // Simulate voting
    alert(
      `Vote cast for ${selectedCandidate.name}! Thank you for participating in democracy.`
    );
    setShowVoteModal(false);
    setSelectedCandidate(null);
  };

  const filteredCandidates = currentCandidates.filter(
    (candidate) =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.party.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container fluid>
      <Row>
        {/* Main Content Area */}
        <Col>
          {currentPosition && (
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h2 className="d-flex align-items-center">
                    {currentPosition.icon} {currentPosition.name} Polls
                  </h2>
                  <p className="text-muted mb-0">
                    {currentPosition.description}
                  </p>
                </div>
                <div className="d-flex gap-2">
                  <Button variant="outline-primary" size="sm">
                    <FaShare className="me-1" />
                    Share Poll
                  </Button>
                  <Button variant="outline-secondary" size="sm">
                    <FaChartBar className="me-1" />
                    View Analytics
                  </Button>
                </div>
              </div>

              <Alert variant="info">
                <strong>Live Poll:</strong> This poll is currently active.
                {currentCandidates.length} candidates are competing for{" "}
                {currentPosition.name.toLowerCase()} position. Total votes cast:{" "}
                <strong>
                  {currentCandidates.reduce((sum, c) => sum + c.votes, 0)}
                </strong>
              </Alert>
            </div>
          )}

          {/* Candidates Grid */}
          <Row>
            {filteredCandidates.map((candidate) => (
              <Col lg={6} key={candidate.id} className="mb-4">
                <Card
                  className={`h-100 ${
                    candidate.isLeading ? "border-success" : ""
                  }`}
                >
                  <Card.Body>
                    <div className="d-flex align-items-start mb-3">
                      <img
                        src={candidate.avatar}
                        alt={candidate.name}
                        className="rounded-circle me-3"
                        style={{ width: "60px", height: "60px" }}
                      />
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <Card.Title className="h6 mb-1">
                              {candidate.name}
                            </Card.Title>
                            <small className="text-muted">
                              {candidate.party}
                            </small>
                          </div>
                          {candidate.isLeading && (
                            <Badge bg="success">
                              <FaCrown className="me-1" />
                              Leading
                            </Badge>
                          )}
                        </div>
                        <div className="d-flex align-items-center mt-2">
                          <FaStar className="text-warning me-1" />
                          <small>{candidate.rating}/5.0</small>
                          <small className="text-muted ms-2">
                            ({candidate.endorsements} endorsements)
                          </small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <small>Vote Percentage</small>
                        <small className="fw-bold">
                          {candidate.percentage}%
                        </small>
                      </div>
                      <ProgressBar
                        now={candidate.percentage}
                        variant={candidate.isLeading ? "success" : "primary"}
                        className="mb-2"
                      />
                      <small className="text-muted">
                        {candidate.votes} votes
                      </small>
                    </div>

                    <div className="mb-3">
                      <h6 className="small fw-bold">Manifesto Highlights:</h6>
                      <p className="small text-muted mb-2">
                        {candidate.manifesto}
                      </p>

                      <div className="row small text-muted">
                        <div className="col-6">
                          <div>
                            <strong>Age:</strong> {candidate.age}
                          </div>
                          <div>
                            <strong>Region:</strong> {candidate.region}
                          </div>
                        </div>
                        <div className="col-6">
                          <div>
                            <strong>Education:</strong> {candidate.education}
                          </div>
                          <div>
                            <strong>Experience:</strong> {candidate.experience}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleVote(candidate)}
                        className="flex-grow-1"
                      >
                        <FaVoteYea className="me-1" />
                        Vote
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        <FaEye className="me-1" />
                        View
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        <FaComment className="me-1" />
                        Comment
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {filteredCandidates.length === 0 && (
            <Alert variant="warning">
              <FaSearch className="me-2" />
              No candidates found matching your search criteria.
            </Alert>
          )}
        </Col>
      </Row>

      {/* Vote Confirmation Modal */}
      <Modal show={showVoteModal} onHide={() => setShowVoteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Your Vote</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedCandidate && (
            <div className="text-center">
              <img
                src={selectedCandidate.avatar}
                alt={selectedCandidate.name}
                className="rounded-circle mb-3"
                style={{ width: "80px", height: "80px" }}
              />
              <h5>{selectedCandidate.name}</h5>
              <p className="text-muted">{selectedCandidate.party}</p>
              <Alert variant="info">
                <strong>Important:</strong> You can only vote once per position.
                This action cannot be undone.
              </Alert>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowVoteModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmVote}>
            <FaVoteYea className="me-1" />
            Confirm Vote
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Polls;
