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
  ProgressBar,
  Nav,
  ListGroup,
  Alert,
  Dropdown,
} from "react-bootstrap";
import {
  FaBullhorn,
  FaStar,
  FaThumbsUp,
  FaComment,
  FaShare,
  FaUser,
  FaFlag,
  FaFilePdf,
  FaDownload,
  FaEye,
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
  FaCrown,
  FaUserTie,
  FaUserGraduate,
  FaUserShield,
  FaCheckCircle,
  FaTimesCircle,
  FaEllipsisH,
  FaArrowLeft,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Campaigns = () => {
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showManifestoModal, setShowManifestoModal] = useState(false);
  const [selectedManifesto, setSelectedManifesto] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("supporters");
  const [filterPosition, setFilterPosition] = useState("all");
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [selectedConstituency, setSelectedConstituency] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);
  const [showPositionModal, setShowPositionModal] = useState(false);

  // Enhanced campaigns with hierarchical positions and paid status
  const campaigns = [
    {
      id: 1,
      candidate: "William Ruto",
      position: "President",
      positionLevel: 1,
      party: "United Democratic Alliance (UDA)",
      avatar: "https://picsum.photos/120/120?random=23",
      rating: 4.8,
      supporters: 15420,
      totalVotes: 25000,
      isPaid: true,
      manifestoUrl: "/manifests/president_ruto.pdf",
      manifestoPreview:
        "Economic transformation, job creation, affordable housing, universal healthcare...",
      platform: [
        "Economic transformation and job creation",
        "Affordable housing for all Kenyans",
        "Universal healthcare coverage",
        "Agricultural modernization",
        "Digital economy development",
      ],
      bio: "William Ruto is the current President of Kenya, serving since 2022. He has extensive experience in government and private sector leadership.",
      isActive: true,
      comments: [
        {
          id: 1,
          user: "John Doe",
          text: "Great manifesto! I support the economic policies.",
          likes: 45,
          timestamp: "2 hours ago",
        },
        {
          id: 2,
          user: "Jane Smith",
          text: "The housing plan is very promising.",
          likes: 23,
          timestamp: "4 hours ago",
        },
      ],
      likes: 892,
      shares: 234,
      views: 15420,
    },
    {
      id: 2,
      candidate: "Raila Odinga",
      position: "President",
      positionLevel: 1,
      party: "Orange Democratic Movement (ODM)",
      avatar: "https://picsum.photos/120/120?random=29",
      rating: 4.5,
      supporters: 12890,
      totalVotes: 22000,
      isPaid: true,
      manifestoUrl: "/manifests/president_odinga.pdf",
      manifestoPreview:
        "Social justice, constitutional reforms, devolution, youth empowerment...",
      platform: [
        "Social justice and equality",
        "Constitutional reforms",
        "Devolution and county development",
        "Youth empowerment and employment",
        "Anti-corruption measures",
      ],
      bio: "Raila Odinga is a veteran politician and former Prime Minister of Kenya. He has been a key figure in Kenya's democratic journey.",
      isActive: true,
      comments: [
        {
          id: 1,
          user: "Peter Kimani",
          text: "Strong on devolution!",
          likes: 67,
          timestamp: "1 hour ago",
        },
        {
          id: 2,
          user: "Mary Wanjiku",
          text: "Youth empowerment is crucial.",
          likes: 34,
          timestamp: "3 hours ago",
        },
      ],
      likes: 756,
      shares: 189,
      views: 12890,
    },
    {
      id: 3,
      candidate: "Grace Wambui",
      position: "Governor",
      positionLevel: 2,
      party: "National Unity Party",
      avatar: "https://picsum.photos/120/120?random=30",
      rating: 4.2,
      supporters: 2890,
      totalVotes: 5000,
      isPaid: true,
      manifestoUrl: "/manifests/governor_wambui.pdf",
      manifestoPreview:
        "County development, healthcare improvement, education, infrastructure...",
      platform: [
        "County infrastructure development",
        "Healthcare system improvement",
        "Education and skills development",
        "Agricultural support programs",
        "Youth and women empowerment",
      ],
      bio: "Grace Wambui is a former teacher and women rights advocate. She has been instrumental in several community development projects.",
      isActive: true,
      comments: [
        {
          id: 1,
          user: "David Mwangi",
          text: "Great plans for our county!",
          likes: 23,
          timestamp: "5 hours ago",
        },
      ],
      likes: 234,
      shares: 67,
      views: 2890,
    },
    {
      id: 4,
      candidate: "John Kamau",
      position: "Member of Parliament",
      positionLevel: 3,
      party: "Democratic Party",
      avatar: "https://picsum.photos/120/120?random=31",
      rating: 4.0,
      supporters: 890,
      totalVotes: 1500,
      isPaid: false,
      manifestoUrl: null,
      manifestoPreview: null,
      platform: [
        "Improve local infrastructure",
        "Support youth employment programs",
        "Enhance healthcare services",
        "Promote agricultural development",
      ],
      bio: "John Kamau is a dedicated community leader with over 10 years of experience in local governance. He has served as a youth leader and community organizer.",
      isActive: true,
      comments: [],
      likes: 45,
      shares: 12,
      views: 890,
    },
    {
      id: 5,
      candidate: "David Ochieng",
      position: "Senator",
      positionLevel: 3,
      party: "Progressive Party",
      avatar: "https://picsum.photos/120/120?random=32",
      rating: 3.8,
      supporters: 756,
      totalVotes: 1200,
      isPaid: false,
      manifestoUrl: null,
      manifestoPreview: null,
      platform: [
        "National security and peace",
        "Economic policies for growth",
        "Healthcare system improvement",
        "Education accessibility",
      ],
      bio: "David Ochieng is a business leader and philanthropist with extensive experience in both private and public sectors.",
      isActive: false,
      comments: [],
      likes: 23,
      shares: 8,
      views: 756,
    },
    {
      id: 6,
      candidate: "Sarah Akinyi",
      position: "County Assembly Member (MCA)",
      positionLevel: 4,
      party: "Independent",
      avatar: "https://picsum.photos/120/120?random=33",
      rating: 4.1,
      supporters: 234,
      totalVotes: 400,
      isPaid: false,
      manifestoUrl: null,
      manifestoPreview: null,
      platform: [
        "Ward development projects",
        "Youth and women programs",
        "Local infrastructure",
        "Community health initiatives",
      ],
      bio: "Sarah Akinyi is a community activist and former youth leader. She has been involved in various grassroots development projects.",
      isActive: true,
      comments: [],
      likes: 12,
      shares: 3,
      views: 234,
    },
  ];

  // Kenya Counties Data
  const kenyaCounties = [
    "Mombasa",
    "Kwale",
    "Kilifi",
    "Tana River",
    "Lamu",
    "Taita Taveta",
    "Garissa",
    "Wajir",
    "Mandera",
    "Marsabit",
    "Isiolo",
    "Meru",
    "Tharaka Nithi",
    "Embu",
    "Kitui",
    "Machakos",
    "Makueni",
    "Nyandarua",
    "Nyeri",
    "Kirinyaga",
    "Murang'a",
    "Kiambu",
    "Turkana",
    "West Pokot",
    "Samburu",
    "Trans Nzoia",
    "Uasin Gishu",
    "Elgeyo Marakwet",
    "Nandi",
    "Baringo",
    "Laikipia",
    "Nakuru",
    "Narok",
    "Kajiado",
    "Kericho",
    "Bomet",
    "Kakamega",
    "Vihiga",
    "Bungoma",
    "Busia",
    "Siaya",
    "Kisumu",
    "Homa Bay",
    "Migori",
    "Kisii",
    "Nyamira",
    "Nairobi",
  ];

  // Sample constituencies and wards data
  const constituenciesByCounty = {
    Nairobi: [
      "Westlands",
      "Dagoretti North",
      "Dagoretti South",
      "Lang'ata",
      "Kibra",
      "Roysambu",
      "Kasarani",
      "Ruaraka",
      "Embakasi South",
      "Embakasi North",
      "Embakasi Central",
      "Embakasi East",
      "Embakasi West",
      "Makadara",
      "Kamukunji",
      "Starehe",
      "Mathare",
    ],
    Mombasa: ["Changamwe", "Jomvu", "Kisauni", "Nyali", "Likoni", "Mvita"],
    Kisumu: [
      "Kisumu East",
      "Kisumu West",
      "Kisumu Central",
      "Seme",
      "Nyando",
      "Muhoroni",
      "Nyakach",
    ],
    Nakuru: [
      "Nakuru Town East",
      "Nakuru Town West",
      "Subukia",
      "Bahati",
      "Gilgil",
      "Naivasha",
      "Kuresoi South",
      "Kuresoi North",
      "Molo",
      "Njoro",
      "Rongai",
    ],
    Kiambu: [
      "Gatundu South",
      "Gatundu North",
      "Juja",
      "Thika Town",
      "Ruiru",
      "Githunguri",
      "Kiambu",
      "Kiambaa",
      "Kabete",
      "Kikuyu",
      "Limuru",
      "Lari",
    ],
  };

  const wardsByConstituency = {
    Westlands: [
      "Parklands/Highridge",
      "Karura",
      "Kangemi",
      "Mountain View",
      "Kilimani",
      "Lavington",
    ],
    "Dagoretti North": [
      "Kawangware",
      "Gatina",
      "Kileleshwa",
      "Kabiro",
      "Mutuini",
      "Ngando",
    ],
    "Dagoretti South": [
      "Mutu-ini",
      "Ngando",
      "Riruta",
      "Uthiru/Ruthimitu",
      "Waithaka",
    ],
    "Lang'ata": [
      "Karen",
      "Nairobi West",
      "Mugumo-ini",
      "South C",
      "Nyayo Highrise",
      "Otiende",
    ],
    Kibra: [
      "Lindi",
      "Makina",
      "Woodley/Kenyatta Golf Course",
      "Sarang'ombe",
      "Gatwekera",
      "Silibwet",
    ],
  };

  const positionLevels = {
    1: { name: "President", icon: <FaCrown />, color: "danger" },
    2: { name: "Governor", icon: <FaUserTie />, color: "warning" },
    3: { name: "MP/Senator", icon: <FaUserGraduate />, color: "info" },
    4: { name: "MCA", icon: <FaUserShield />, color: "success" },
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    if (filterPosition !== "all") {
      return campaign.positionLevel === parseInt(filterPosition);
    }
    return true;
  });

  const sortedCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (sortBy) {
      case "supporters":
        return b.supporters - a.supporters;
      case "rating":
        return b.rating - a.rating;
      case "position":
        return a.positionLevel - b.positionLevel;
      default:
        return b.supporters - a.supporters;
    }
  });

  const handleViewCampaign = (campaign) => {
    setSelectedCampaign(campaign);
  };

  const handleViewManifesto = (campaign) => {
    if (campaign.isPaid && campaign.manifestoUrl) {
      setSelectedManifesto(campaign);
      setShowManifestoModal(true);
    }
  };

  const handleSupport = (campaignId) => {
    // Handle support logic
    alert("Support registered for campaign!");
  };

  const handleLike = (campaignId) => {
    // Handle like logic
    alert("Campaign liked!");
  };

  const handleComment = (campaignId) => {
    // Handle comment logic
    alert("Comment feature coming soon!");
  };

  // Sample candidates data for different positions
  const presidentialCandidates = [
    {
      id: 1,
      name: "William Ruto",
      party: "United Democratic Alliance (UDA)",
      avatar: "https://picsum.photos/120/120?random=23",
      manifesto:
        "Economic transformation, job creation, affordable housing, universal healthcare, agricultural modernization, digital economy development",
      rating: 4.8,
      supporters: 15420,
      totalVotes: 25000,
      isPaid: true,
      bio: "William Ruto is the current President of Kenya, serving since 2022. He has extensive experience in government and private sector leadership.",
    },
    {
      id: 2,
      name: "Raila Odinga",
      party: "Orange Democratic Movement (ODM)",
      avatar: "https://picsum.photos/120/120?random=29",
      manifesto:
        "Social justice, constitutional reforms, devolution, youth empowerment, anti-corruption measures, national unity",
      rating: 4.5,
      supporters: 12890,
      totalVotes: 22000,
      isPaid: true,
      bio: "Raila Odinga is a veteran politician and former Prime Minister of Kenya. He has been a key figure in Kenya's democratic journey.",
    },
  ];

  const governorCandidates = {
    Nairobi: [
      {
        id: 1,
        name: "Johnson Sakaja",
        party: "United Democratic Alliance (UDA)",
        avatar: "https://picsum.photos/120/120?random=40",
        manifesto:
          "Nairobi transformation, infrastructure development, healthcare improvement, education reform, youth empowerment",
        rating: 4.2,
        supporters: 8900,
        totalVotes: 15000,
        isPaid: true,
        bio: "Johnson Sakaja is the current Governor of Nairobi County, focusing on transforming the capital city.",
      },
      {
        id: 2,
        name: "Polycarp Igathe",
        party: "Jubilee Party",
        avatar: "https://picsum.photos/120/120?random=41",
        manifesto:
          "Smart city initiatives, public transport, housing, healthcare, education",
        rating: 4.0,
        supporters: 7200,
        totalVotes: 12000,
        isPaid: true,
        bio: "Polycarp Igathe is a business leader and former Deputy Governor of Nairobi County.",
      },
    ],
    Mombasa: [
      {
        id: 3,
        name: "Abdulswamad Nassir",
        party: "Orange Democratic Movement (ODM)",
        avatar: "https://picsum.photos/120/120?random=42",
        manifesto:
          "Coastal development, tourism, port expansion, youth employment, healthcare",
        rating: 4.1,
        supporters: 6500,
        totalVotes: 10000,
        isPaid: true,
        bio: "Abdulswamad Nassir is the current Governor of Mombasa County.",
      },
    ],
  };

  const handleShare = (campaignId, platform) => {
    const campaign = campaigns.find((c) => c.id === campaignId);
    const shareText = `Check out ${campaign.candidate}'s campaign for ${campaign.position} on The Baraza!`;
    const shareUrl = window.location.href;

    let shareLink = "";
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          shareUrl
        )}&quote=${encodeURIComponent(shareText)}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          shareText
        )}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case "whatsapp":
        shareLink = `https://wa.me/?text=${encodeURIComponent(
          shareText + " " + shareUrl
        )}`;
        break;
      case "telegram":
        shareLink = `https://t.me/share/url?url=${encodeURIComponent(
          shareUrl
        )}&text=${encodeURIComponent(shareText)}`;
        break;
      default:
        break;
    }

    if (shareLink) {
      window.open(shareLink, "_blank");
    }
  };

  const getPositionIcon = (level) => {
    return positionLevels[level]?.icon || <FaUser />;
  };

  const handlePositionClick = (position) => {
    setSelectedPosition(position);
    setSelectedCounty(null);
    setSelectedConstituency(null);
    setSelectedWard(null);
    setShowPositionModal(true);
  };

  const handleCountySelect = (county) => {
    setSelectedCounty(county);
    setSelectedConstituency(null);
    setSelectedWard(null);
  };

  const handleConstituencySelect = (constituency) => {
    setSelectedConstituency(constituency);
    setSelectedWard(null);
  };

  const handleWardSelect = (ward) => {
    setSelectedWard(ward);
  };

  const getCurrentCandidates = () => {
    if (selectedPosition === "President") {
      return presidentialCandidates;
    } else if (selectedPosition === "Governor" && selectedCounty) {
      return governorCandidates[selectedCounty] || [];
    } else if (selectedPosition === "Senator" && selectedCounty) {
      return governorCandidates[selectedCounty] || []; // Using same data for demo
    } else if (
      selectedPosition === "MP" &&
      selectedCounty &&
      selectedConstituency
    ) {
      return governorCandidates[selectedCounty] || []; // Using same data for demo
    } else if (selectedPosition === "Women Rep" && selectedCounty) {
      return governorCandidates[selectedCounty] || []; // Using same data for demo
    } else if (
      selectedPosition === "MCA" &&
      selectedCounty &&
      selectedConstituency &&
      selectedWard
    ) {
      return governorCandidates[selectedCounty] || []; // Using same data for demo
    }
    return [];
  };

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2>Political Campaigns</h2>
              <p className="text-muted">
                Discover and engage with political candidates
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowCampaignModal(true)}
              className="d-flex align-items-center"
            >
              <FaBullhorn className="me-2" />
              Register Campaign
            </Button>
          </div>

          {/* Filters and Sorting */}
          <Card className="mb-4">
            <Card.Body>
              <Row>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Filter by Position</Form.Label>
                    <Form.Select
                      value={filterPosition}
                      onChange={(e) => setFilterPosition(e.target.value)}
                    >
                      <option value="all">All Positions</option>
                      <option value="1">President</option>
                      <option value="2">Governor</option>
                      <option value="3">MP/Senator</option>
                      <option value="4">MCA</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Sort By</Form.Label>
                    <Form.Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="supporters">Most Supporters</option>
                      <option value="rating">Highest Rating</option>
                      <option value="position">Position Level</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Show</Form.Label>
                    <Nav
                      variant="pills"
                      activeKey={activeTab}
                      onSelect={(k) => setActiveTab(k)}
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="all">All</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="paid">Sponsored Campaigns</Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Position Breakdown - Horizontal Layout */}
          <Row className="mb-4">
            <Col>
              <Card>
                <Card.Body>
                  <h5 className="mb-3">Position Breakdown</h5>
                  <Row>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("President")}
                      >
                        <div
                          className="text-danger mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaCrown />
                        </div>
                        <div className="fw-bold">President</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter((c) => c.position === "President")
                              .length
                          }
                        </Badge>
                      </div>
                    </Col>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("Senator")}
                      >
                        <div
                          className="text-warning mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaUserGraduate />
                        </div>
                        <div className="fw-bold">Senator</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter((c) => c.position === "Senator")
                              .length
                          }
                        </Badge>
                      </div>
                    </Col>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("Governor")}
                      >
                        <div
                          className="text-warning mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaUserTie />
                        </div>
                        <div className="fw-bold">Governor</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter((c) => c.position === "Governor")
                              .length
                          }
                        </Badge>
                      </div>
                    </Col>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("MP")}
                      >
                        <div
                          className="text-info mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaUserGraduate />
                        </div>
                        <div className="fw-bold">MP</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter(
                              (c) => c.position === "Member of Parliament"
                            ).length
                          }
                        </Badge>
                      </div>
                    </Col>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("Women Rep")}
                      >
                        <div
                          className="text-info mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaUserGraduate />
                        </div>
                        <div className="fw-bold">Women Rep</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter(
                              (c) => c.position === "Women Representative"
                            ).length
                          }
                        </Badge>
                      </div>
                    </Col>
                    <Col xs={6} sm={2} className="text-center mb-3">
                      <div
                        className="d-flex flex-column align-items-center position-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePositionClick("MCA")}
                      >
                        <div
                          className="text-success mb-2"
                          style={{ fontSize: "2rem" }}
                        >
                          <FaUserShield />
                        </div>
                        <div className="fw-bold">MCA</div>
                        <Badge bg="secondary" className="mt-1">
                          {
                            campaigns.filter(
                              (c) =>
                                c.position === "County Assembly Member (MCA)"
                            ).length
                          }
                        </Badge>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            {sortedCampaigns
              .filter(
                (campaign) =>
                  activeTab === "all" ||
                  (activeTab === "paid" && campaign.isPaid)
              )
              .map((campaign) => (
                <Col lg={6} key={campaign.id} className="mb-4">
                  <Card className="campaign-card h-100">
                    <Card.Body>
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src={campaign.avatar}
                          alt={campaign.candidate}
                          className="rounded-circle me-3"
                          style={{ width: "80px", height: "80px" }}
                        />
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-1">
                            <Card.Title className="h6 mb-0 me-2">
                              {campaign.candidate}
                            </Card.Title>
                            {campaign.isPaid && (
                              <Badge bg="success" className="me-1">
                                <FaCheckCircle className="me-1" />
                                Sponsored
                              </Badge>
                            )}
                            {!campaign.isPaid && (
                              <Badge bg="secondary" className="me-1">
                                <FaTimesCircle className="me-1" />
                                Free
                              </Badge>
                            )}
                          </div>
                          <div className="d-flex align-items-center mb-1">
                            {getPositionIcon(campaign.positionLevel)}
                            <span className="ms-1 small">
                              {campaign.position}
                            </span>
                          </div>
                          <p className="text-muted small mb-0">
                            {campaign.party}
                          </p>
                        </div>
                        <Badge bg={campaign.isActive ? "success" : "secondary"}>
                          {campaign.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>

                      {campaign.isPaid && campaign.manifestoPreview && (
                        <Alert variant="info" className="mb-3">
                          <div className="d-flex align-items-center">
                            <FaFilePdf className="me-2" />
                            <div>
                              <strong>
                                Sponsored Campaign - Manifesto Available
                              </strong>
                              <div className="small">
                                {campaign.manifestoPreview.substring(0, 100)}...
                              </div>
                            </div>
                          </div>
                        </Alert>
                      )}

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="d-flex align-items-center">
                          <FaStar className="text-warning me-1" />
                          <span className="small">{campaign.rating}</span>
                        </div>
                        <div className="text-end">
                          <div className="fw-bold">
                            {campaign.supporters.toLocaleString()}
                          </div>
                          <small className="text-muted">Supporters</small>
                        </div>
                      </div>

                      <div className="mb-3">
                        <small className="text-muted">Support Level</small>
                        <ProgressBar
                          now={
                            (campaign.supporters / campaign.totalVotes) * 100
                          }
                          className="mt-1"
                          variant="success"
                        />
                      </div>

                      <div className="d-flex gap-2 mb-3">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleViewCampaign(campaign)}
                        >
                          <FaEye className="me-1" />
                          View
                        </Button>
                        {campaign.isPaid && campaign.manifestoUrl && (
                          <Button
                            variant="outline-info"
                            size="sm"
                            onClick={() => handleViewManifesto(campaign)}
                          >
                            <FaFilePdf className="me-1" />
                            Manifesto
                          </Button>
                        )}
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleSupport(campaign.id)}
                        >
                          Support
                        </Button>
                      </div>

                      {/* Social Interactions */}
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex gap-2">
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleLike(campaign.id)}
                          >
                            <FaHeart className="me-1" />
                            {campaign.likes}
                          </Button>
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleComment(campaign.id)}
                          >
                            <FaComment className="me-1" />
                            {campaign.comments.length}
                          </Button>
                        </div>
                        <Dropdown>
                          <Dropdown.Toggle
                            variant="outline-secondary"
                            size="sm"
                          >
                            <FaShare className="me-1" />
                            Share
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item
                              onClick={() =>
                                handleShare(campaign.id, "facebook")
                              }
                            >
                              <FaFacebook className="me-2" />
                              Facebook
                            </Dropdown.Item>
                            <Dropdown.Item
                              onClick={() =>
                                handleShare(campaign.id, "twitter")
                              }
                            >
                              <FaTwitter className="me-2" />
                              Twitter
                            </Dropdown.Item>
                            <Dropdown.Item
                              onClick={() =>
                                handleShare(campaign.id, "whatsapp")
                              }
                            >
                              <FaWhatsapp className="me-2" />
                              WhatsApp
                            </Dropdown.Item>
                            <Dropdown.Item
                              onClick={() =>
                                handleShare(campaign.id, "telegram")
                              }
                            >
                              <FaTelegram className="me-2" />
                              Telegram
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </Card.Body>

                    {/* Quick Actions Icons on top of campaign cards */}
                    <div className="position-absolute top-0 end-0 m-2">
                      <div className="d-flex gap-1">
                        <Button
                          variant="light"
                          size="sm"
                          className="rounded-circle"
                          style={{
                            width: "32px",
                            height: "32px",
                            padding: "0",
                          }}
                          title="Register to Vote"
                        >
                          <FaUser size={12} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="rounded-circle"
                          style={{
                            width: "32px",
                            height: "32px",
                            padding: "0",
                          }}
                          title="View Election Info"
                        >
                          <FaEye size={12} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="rounded-circle"
                          style={{
                            width: "32px",
                            height: "32px",
                            padding: "0",
                          }}
                          title="Report Issues"
                        >
                          <FaFlag size={12} />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
          </Row>
        </Col>
      </Row>

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <Modal
          show={!!selectedCampaign}
          onHide={() => setSelectedCampaign(null)}
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>
              <div className="d-flex align-items-center">
                {getPositionIcon(selectedCampaign.positionLevel)}
                <span className="ms-2">
                  {selectedCampaign.candidate} - {selectedCampaign.position}
                </span>
              </div>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col md={4} className="text-center">
                <img
                  src={selectedCampaign.avatar}
                  alt={selectedCampaign.candidate}
                  className="rounded-circle mb-3"
                  style={{ width: "120px", height: "120px" }}
                />
                <h5>{selectedCampaign.candidate}</h5>
                <p className="text-muted">{selectedCampaign.party}</p>

                {selectedCampaign.isPaid && (
                  <Badge bg="success" className="mb-2">
                    <FaCheckCircle className="me-1" />
                    Sponsored Campaign
                  </Badge>
                )}

                <div className="d-flex justify-content-center align-items-center mb-3">
                  <FaStar className="text-warning me-1" />
                  <span>{selectedCampaign.rating}</span>
                </div>

                <div className="d-flex justify-content-center gap-3 mb-3">
                  <div className="text-center">
                    <div className="fw-bold">
                      {selectedCampaign.supporters.toLocaleString()}
                    </div>
                    <small className="text-muted">Supporters</small>
                  </div>
                  <div className="text-center">
                    <div className="fw-bold">
                      {selectedCampaign.totalVotes.toLocaleString()}
                    </div>
                    <small className="text-muted">Total Votes</small>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <Button
                    variant="success"
                    onClick={() => handleSupport(selectedCampaign.id)}
                  >
                    Support Campaign
                  </Button>
                  {selectedCampaign.isPaid && selectedCampaign.manifestoUrl && (
                    <Button
                      variant="outline-info"
                      onClick={() => handleViewManifesto(selectedCampaign)}
                    >
                      <FaFilePdf className="me-2" />
                      View Manifesto
                    </Button>
                  )}
                </div>
              </Col>

              <Col md={8}>
                <h6>About the Candidate</h6>
                <p className="text-muted mb-4">{selectedCampaign.bio}</p>

                <h6>Platform & Priorities</h6>
                <ul className="list-unstyled">
                  {selectedCampaign.platform.map((item, index) => (
                    <li key={index} className="mb-2">
                      <FaFlag className="text-primary me-2" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <h6>Support Level</h6>
                  <ProgressBar
                    now={
                      (selectedCampaign.supporters /
                        selectedCampaign.totalVotes) *
                      100
                    }
                    className="mb-2"
                    variant="success"
                  />
                  <small className="text-muted">
                    {selectedCampaign.supporters.toLocaleString()} of{" "}
                    {selectedCampaign.totalVotes.toLocaleString()} votes
                  </small>
                </div>

                {/* Comments Section */}
                {selectedCampaign.comments.length > 0 && (
                  <div className="mt-4">
                    <h6>Comments</h6>
                    <ListGroup>
                      {selectedCampaign.comments.map((comment) => (
                        <ListGroup.Item key={comment.id}>
                          <div className="d-flex justify-content-between">
                            <strong>{comment.user}</strong>
                            <small className="text-muted">
                              {comment.timestamp}
                            </small>
                          </div>
                          <p className="mb-1">{comment.text}</p>
                          <div className="d-flex align-items-center">
                            <Button
                              variant="link"
                              size="sm"
                              className="p-0 me-2"
                            >
                              <FaThumbsUp className="me-1" />
                              {comment.likes}
                            </Button>
                            <Button variant="link" size="sm" className="p-0">
                              <FaComment className="me-1" />
                              Reply
                            </Button>
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>
                )}
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <div className="d-flex gap-2">
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => handleLike(selectedCampaign.id)}
              >
                <FaHeart className="me-1" />
                Like ({selectedCampaign.likes})
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => handleComment(selectedCampaign.id)}
              >
                <FaComment className="me-1" />
                Comment
              </Button>
              <Dropdown>
                <Dropdown.Toggle variant="outline-info" size="sm">
                  <FaShare className="me-1" />
                  Share
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item
                    onClick={() => handleShare(selectedCampaign.id, "facebook")}
                  >
                    <FaFacebook className="me-2" />
                    Facebook
                  </Dropdown.Item>
                  <Dropdown.Item
                    onClick={() => handleShare(selectedCampaign.id, "twitter")}
                  >
                    <FaTwitter className="me-2" />
                    Twitter
                  </Dropdown.Item>
                  <Dropdown.Item
                    onClick={() => handleShare(selectedCampaign.id, "whatsapp")}
                  >
                    <FaWhatsapp className="me-2" />
                    WhatsApp
                  </Dropdown.Item>
                  <Dropdown.Item
                    onClick={() => handleShare(selectedCampaign.id, "telegram")}
                  >
                    <FaTelegram className="me-2" />
                    Telegram
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <Button
              variant="secondary"
              onClick={() => setSelectedCampaign(null)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}

      {/* Manifesto Modal */}
      {selectedManifesto && (
        <Modal
          show={showManifestoModal}
          onHide={() => setShowManifestoModal(false)}
          size="xl"
        >
          <Modal.Header closeButton>
            <Modal.Title>
              <div className="d-flex align-items-center">
                <FaFilePdf className="me-2 text-danger" />
                {selectedManifesto.candidate} - Manifesto
              </div>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col md={4}>
                <Card>
                  <Card.Body>
                    <h6>Manifesto Details</h6>
                    <p className="text-muted small">
                      This is the official manifesto for{" "}
                      {selectedManifesto.candidate}, running for{" "}
                      {selectedManifesto.position} on the{" "}
                      {selectedManifesto.party} ticket.
                    </p>

                    <div className="d-grid gap-2">
                      <Button variant="outline-primary" size="sm">
                        <FaDownload className="me-2" />
                        Download PDF
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        <FaEye className="me-2" />
                        View Online
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={8}>
                <div
                  className="border rounded p-3"
                  style={{ height: "500px", backgroundColor: "#f8f9fa" }}
                >
                  <div className="text-center text-muted">
                    <FaFilePdf size={48} className="mb-3" />
                    <h6>Manifesto Preview</h6>
                    <p className="small">
                      {selectedManifesto.manifestoPreview}
                    </p>
                    <p className="small text-muted">
                      Click "View Online" or "Download PDF" to access the full
                      manifesto.
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowManifestoModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}

      {/* Register Campaign Modal */}
      <Modal
        show={showCampaignModal}
        onHide={() => setShowCampaignModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Register Political Campaign</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Candidate Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter candidate name"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Position</Form.Label>
                  <Form.Select>
                    <option>Select Position</option>
                    <option value="1">President</option>
                    <option value="2">Governor</option>
                    <option value="3">Member of Parliament</option>
                    <option value="3">Senator</option>
                    <option value="4">County Assembly Member (MCA)</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Political Party</Form.Label>
              <Form.Control type="text" placeholder="Enter political party" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Candidate Bio</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Tell us about the candidate"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Platform & Priorities</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="List the candidate's main priorities and platform"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Sponsored Campaign Space (Includes manifesto upload and enhanced features)"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowCampaignModal(false)}
          >
            Cancel
          </Button>
          <Button variant="primary">Register Campaign</Button>
        </Modal.Footer>
      </Modal>

      {/* Position Selection Modal */}
      <Modal
        show={showPositionModal}
        onHide={() => setShowPositionModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedPosition} Candidates</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPosition === "President" ? (
            <div>
              <h6 className="mb-3">Presidential Candidates</h6>
              <Row>
                {presidentialCandidates.map((candidate) => (
                  <Col md={6} key={candidate.id} className="mb-3">
                    <Card>
                      <Card.Body>
                        <div className="d-flex align-items-center mb-3">
                          <img
                            src={candidate.avatar}
                            alt={candidate.name}
                            className="rounded-circle me-3"
                            style={{ width: "60px", height: "60px" }}
                          />
                          <div>
                            <h6 className="mb-1">{candidate.name}</h6>
                            <small className="text-muted">
                              {candidate.party}
                            </small>
                          </div>
                        </div>
                        <p className="small text-muted mb-2">{candidate.bio}</p>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <div>
                            <FaStar className="text-warning me-1" />
                            <span className="small">{candidate.rating}</span>
                          </div>
                          <div className="text-end">
                            <div className="fw-bold">
                              {candidate.supporters.toLocaleString()}
                            </div>
                            <small className="text-muted">Supporters</small>
                          </div>
                        </div>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => {
                            setSelectedCampaign({
                              ...candidate,
                              position: "President",
                              positionLevel: 1,
                            });
                            setShowPositionModal(false);
                          }}
                        >
                          View Manifesto
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          ) : selectedPosition === "Governor" ? (
            <div>
              <h6 className="mb-3">Select County</h6>
              {!selectedCounty ? (
                <Row>
                  {kenyaCounties.map((county) => (
                    <Col md={4} key={county} className="mb-2">
                      <Button
                        variant="outline-primary"
                        className="w-100"
                        onClick={() => handleCountySelect(county)}
                      >
                        {county}
                      </Button>
                    </Col>
                  ))}
                </Row>
              ) : (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedCounty(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">
                      {selectedCounty} Governor Candidates
                    </h6>
                  </div>
                  <Row>
                    {(governorCandidates[selectedCounty] || []).map(
                      (candidate) => (
                        <Col md={6} key={candidate.id} className="mb-3">
                          <Card>
                            <Card.Body>
                              <div className="d-flex align-items-center mb-3">
                                <img
                                  src={candidate.avatar}
                                  alt={candidate.name}
                                  className="rounded-circle me-3"
                                  style={{ width: "60px", height: "60px" }}
                                />
                                <div>
                                  <h6 className="mb-1">{candidate.name}</h6>
                                  <small className="text-muted">
                                    {candidate.party}
                                  </small>
                                </div>
                              </div>
                              <p className="small text-muted mb-2">
                                {candidate.bio}
                              </p>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div>
                                  <FaStar className="text-warning me-1" />
                                  <span className="small">
                                    {candidate.rating}
                                  </span>
                                </div>
                                <div className="text-end">
                                  <div className="fw-bold">
                                    {candidate.supporters.toLocaleString()}
                                  </div>
                                  <small className="text-muted">
                                    Supporters
                                  </small>
                                </div>
                              </div>
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => {
                                  setSelectedCampaign({
                                    ...candidate,
                                    position: "Governor",
                                    positionLevel: 2,
                                  });
                                  setShowPositionModal(false);
                                }}
                              >
                                View Manifesto
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              )}
            </div>
          ) : selectedPosition === "MP" ? (
            <div>
              <h6 className="mb-3">Select County</h6>
              {!selectedCounty ? (
                <Row>
                  {kenyaCounties.map((county) => (
                    <Col md={4} key={county} className="mb-2">
                      <Button
                        variant="outline-primary"
                        className="w-100"
                        onClick={() => handleCountySelect(county)}
                      >
                        {county}
                      </Button>
                    </Col>
                  ))}
                </Row>
              ) : !selectedConstituency ? (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedCounty(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">
                      Select Constituency in {selectedCounty}
                    </h6>
                  </div>
                  <Row>
                    {(constituenciesByCounty[selectedCounty] || []).map(
                      (constituency) => (
                        <Col md={4} key={constituency} className="mb-2">
                          <Button
                            variant="outline-info"
                            className="w-100"
                            onClick={() =>
                              handleConstituencySelect(constituency)
                            }
                          >
                            {constituency}
                          </Button>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              ) : (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedConstituency(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">
                      {selectedConstituency} MP Candidates
                    </h6>
                  </div>
                  <Row>
                    {(governorCandidates[selectedCounty] || []).map(
                      (candidate) => (
                        <Col md={6} key={candidate.id} className="mb-3">
                          <Card>
                            <Card.Body>
                              <div className="d-flex align-items-center mb-3">
                                <img
                                  src={candidate.avatar}
                                  alt={candidate.name}
                                  className="rounded-circle me-3"
                                  style={{ width: "60px", height: "60px" }}
                                />
                                <div>
                                  <h6 className="mb-1">{candidate.name}</h6>
                                  <small className="text-muted">
                                    {candidate.party}
                                  </small>
                                </div>
                              </div>
                              <p className="small text-muted mb-2">
                                {candidate.bio}
                              </p>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div>
                                  <FaStar className="text-warning me-1" />
                                  <span className="small">
                                    {candidate.rating}
                                  </span>
                                </div>
                                <div className="text-end">
                                  <div className="fw-bold">
                                    {candidate.supporters.toLocaleString()}
                                  </div>
                                  <small className="text-muted">
                                    Supporters
                                  </small>
                                </div>
                              </div>
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => {
                                  setSelectedCampaign({
                                    ...candidate,
                                    position: "Member of Parliament",
                                    positionLevel: 3,
                                  });
                                  setShowPositionModal(false);
                                }}
                              >
                                View Manifesto
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              )}
            </div>
          ) : selectedPosition === "MCA" ? (
            <div>
              <h6 className="mb-3">Select County</h6>
              {!selectedCounty ? (
                <Row>
                  {kenyaCounties.map((county) => (
                    <Col md={4} key={county} className="mb-2">
                      <Button
                        variant="outline-primary"
                        className="w-100"
                        onClick={() => handleCountySelect(county)}
                      >
                        {county}
                      </Button>
                    </Col>
                  ))}
                </Row>
              ) : !selectedConstituency ? (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedCounty(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">
                      Select Constituency in {selectedCounty}
                    </h6>
                  </div>
                  <Row>
                    {(constituenciesByCounty[selectedCounty] || []).map(
                      (constituency) => (
                        <Col md={4} key={constituency} className="mb-2">
                          <Button
                            variant="outline-info"
                            className="w-100"
                            onClick={() =>
                              handleConstituencySelect(constituency)
                            }
                          >
                            {constituency}
                          </Button>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              ) : !selectedWard ? (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedConstituency(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">
                      Select Ward in {selectedConstituency}
                    </h6>
                  </div>
                  <Row>
                    {(wardsByConstituency[selectedConstituency] || []).map(
                      (ward) => (
                        <Col md={4} key={ward} className="mb-2">
                          <Button
                            variant="outline-success"
                            className="w-100"
                            onClick={() => handleWardSelect(ward)}
                          >
                            {ward}
                          </Button>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              ) : (
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={() => setSelectedWard(null)}
                    >
                      <FaArrowLeft />
                    </Button>
                    <h6 className="mb-0">{selectedWard} MCA Candidates</h6>
                  </div>
                  <Row>
                    {(governorCandidates[selectedCounty] || []).map(
                      (candidate) => (
                        <Col md={6} key={candidate.id} className="mb-3">
                          <Card>
                            <Card.Body>
                              <div className="d-flex align-items-center mb-3">
                                <img
                                  src={candidate.avatar}
                                  alt={candidate.name}
                                  className="rounded-circle me-3"
                                  style={{ width: "60px", height: "60px" }}
                                />
                                <div>
                                  <h6 className="mb-1">{candidate.name}</h6>
                                  <small className="text-muted">
                                    {candidate.party}
                                  </small>
                                </div>
                              </div>
                              <p className="small text-muted mb-2">
                                {candidate.bio}
                              </p>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div>
                                  <FaStar className="text-warning me-1" />
                                  <span className="small">
                                    {candidate.rating}
                                  </span>
                                </div>
                                <div className="text-end">
                                  <div className="fw-bold">
                                    {candidate.supporters.toLocaleString()}
                                  </div>
                                  <small className="text-muted">
                                    Supporters
                                  </small>
                                </div>
                              </div>
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => {
                                  setSelectedCampaign({
                                    ...candidate,
                                    position: "County Assembly Member (MCA)",
                                    positionLevel: 4,
                                  });
                                  setShowPositionModal(false);
                                }}
                              >
                                View Manifesto
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      )
                    )}
                  </Row>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center">
              <p>Select a position to view candidates</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowPositionModal(false)}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Campaigns;
