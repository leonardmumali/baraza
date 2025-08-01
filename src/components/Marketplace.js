import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Form,
  Modal,
  ListGroup,
  Alert,
  Dropdown,
} from "react-bootstrap";
import {
  FaStore,
  FaSearch,
  FaFilter,
  FaSort,
  FaHeart,
  FaShare,
  FaComment,
  FaUser,
  FaMapMarkerAlt,
  FaClock,
  FaTag,
  FaPlus,
  FaEllipsisH,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Marketplace = () => {
  const { currentUser } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  // Demo marketplace data
  const marketplaceItems = [
    {
      id: 1,
      title: "iPhone 13 Pro - Excellent Condition",
      price: 85000,
      originalPrice: 120000,
      category: "Electronics",
      condition: "Used - Like New",
      location: "Nairobi, Westlands",
      seller: {
        name: "John Kamau",
        avatar: "https://picsum.photos/40/40?random=1",
        rating: 4.8,
        verified: true,
      },
      description:
        "iPhone 13 Pro 256GB in excellent condition. No scratches, comes with original box and charger.",
      images: [
        "https://picsum.photos/300/200?random=10",
        "https://picsum.photos/300/200?random=11",
      ],
      postedDate: "2 hours ago",
      views: 45,
      likes: 12,
      comments: 3,
      negotiable: true,
      featured: true,
    },
    {
      id: 2,
      title: "Toyota Land Cruiser 2018",
      price: 8500000,
      originalPrice: 12000000,
      category: "Vehicles",
      condition: "Used",
      location: "Mombasa, Nyali",
      seller: {
        name: "Sarah Muthoni",
        avatar: "https://picsum.photos/40/40?random=2",
        rating: 4.9,
        verified: true,
      },
      description:
        "Toyota Land Cruiser 2018 model, well maintained, full service history, perfect for family or business.",
      images: [
        "https://picsum.photos/300/200?random=12",
        "https://picsum.photos/300/200?random=13",
      ],
      postedDate: "1 day ago",
      views: 234,
      likes: 67,
      comments: 15,
      negotiable: true,
      featured: false,
    },
    {
      id: 3,
      title: "3 Bedroom House for Rent",
      price: 45000,
      originalPrice: 50000,
      category: "Real Estate",
      condition: "New",
      location: "Nairobi, Kilimani",
      seller: {
        name: "David Ochieng",
        avatar: "https://picsum.photos/40/40?random=3",
        rating: 4.7,
        verified: true,
      },
      description:
        "Beautiful 3 bedroom house with modern amenities, security, parking, and garden. Available immediately.",
      images: [
        "https://picsum.photos/300/200?random=14",
        "https://picsum.photos/300/200?random=15",
      ],
      postedDate: "3 days ago",
      views: 189,
      likes: 34,
      comments: 8,
      negotiable: false,
      featured: true,
    },
    {
      id: 4,
      title: "MacBook Pro 2022 - M2 Chip",
      price: 180000,
      originalPrice: 250000,
      category: "Electronics",
      condition: "Used - Good",
      location: "Nairobi, Lavington",
      seller: {
        name: "Grace Wambui",
        avatar: "https://picsum.photos/40/40?random=4",
        rating: 4.6,
        verified: false,
      },
      description:
        "MacBook Pro with M2 chip, 16GB RAM, 512GB SSD. Perfect for work and development.",
      images: [
        "https://picsum.photos/300/200?random=16",
        "https://picsum.photos/300/200?random=17",
      ],
      postedDate: "5 days ago",
      views: 156,
      likes: 28,
      comments: 6,
      negotiable: true,
      featured: false,
    },
    {
      id: 5,
      title: "Fresh Organic Vegetables",
      price: 2500,
      originalPrice: 3000,
      category: "Agriculture",
      condition: "New",
      location: "Nakuru, Rongai",
      seller: {
        name: "Peter Kimani",
        avatar: "https://picsum.photos/40/40?random=5",
        rating: 4.9,
        verified: true,
      },
      description:
        "Fresh organic vegetables from our farm. Tomatoes, onions, potatoes, and more. Bulk orders welcome.",
      images: [
        "https://picsum.photos/300/200?random=18",
        "https://picsum.photos/300/200?random=19",
      ],
      postedDate: "1 week ago",
      views: 89,
      likes: 45,
      comments: 12,
      negotiable: true,
      featured: false,
    },
    {
      id: 6,
      title: "Professional Camera Equipment",
      price: 75000,
      originalPrice: 120000,
      category: "Electronics",
      condition: "Used - Excellent",
      location: "Nairobi, Westlands",
      seller: {
        name: "Mary Wanjiku",
        avatar: "https://picsum.photos/40/40?random=6",
        rating: 4.8,
        verified: true,
      },
      description:
        "Canon EOS R6 with 24-70mm lens, tripod, and carrying case. Perfect for professional photography.",
      images: [
        "https://picsum.photos/300/200?random=20",
        "https://picsum.photos/300/200?random=21",
      ],
      postedDate: "2 weeks ago",
      views: 203,
      likes: 56,
      comments: 9,
      negotiable: true,
      featured: true,
    },
  ];

  const categories = [
    "All Categories",
    "Electronics",
    "Vehicles",
    "Real Estate",
    "Agriculture",
    "Fashion",
    "Home & Garden",
    "Services",
  ];

  const filteredItems = marketplaceItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "recent":
        return new Date(b.postedDate) - new Date(a.postedDate);
      case "popular":
        return b.views - a.views;
      default:
        return new Date(b.postedDate) - new Date(a.postedDate);
    }
  });

  const handleViewItem = (item) => {
    setSelectedItem(item);
  };

  const handleLike = (itemId) => {
    console.log("Liked item:", itemId);
  };

  const handleShare = (itemId, platform) => {
    const item = marketplaceItems.find((i) => i.id === itemId);
    const shareText = `Check out this ${item.title} on The Baraza Marketplace!`;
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

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
    }).format(price);
  };

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="d-flex align-items-center">
                <FaStore className="me-2" />
                Marketplace
              </h2>
              <p className="text-muted mb-0">
                Buy and sell items in your community
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
              className="d-flex align-items-center"
            >
              <FaPlus className="me-2" />
              Sell Item
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-4">
            <Card.Body>
              <Row>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Search Items</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="text"
                        placeholder="Search for items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <FaSearch className="position-absolute top-50 end-0 translate-middle-y me-2 text-muted" />
                    </div>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Category</Form.Label>
                    <Form.Select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      {categories.map((category) => (
                        <option
                          key={category}
                          value={
                            category === "All Categories" ? "all" : category
                          }
                        >
                          {category}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Sort By</Form.Label>
                    <Form.Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="recent">Most Recent</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>&nbsp;</Form.Label>
                    <div className="d-grid">
                      <Button variant="outline-secondary" size="sm">
                        <FaFilter className="me-1" />
                        More Filters
                      </Button>
                    </div>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Marketplace Items */}
          <Row>
            {sortedItems.map((item) => (
              <Col lg={6} key={item.id} className="mb-4">
                <Card className="marketplace-item h-100">
                  <div className="position-relative">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    {item.featured && (
                      <Badge
                        bg="warning"
                        className="position-absolute top-0 start-0 m-2"
                      >
                        Featured
                      </Badge>
                    )}
                    <div className="position-absolute top-0 end-0 m-2">
                      <Button
                        variant="light"
                        size="sm"
                        className="rounded-circle"
                        onClick={() => handleLike(item.id)}
                      >
                        <FaHeart />
                      </Button>
                    </div>
                  </div>
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="flex-grow-1">
                        <Card.Title className="h6 mb-1">
                          {item.title}
                        </Card.Title>
                        <div className="d-flex align-items-center mb-2">
                          <FaMapMarkerAlt className="text-muted me-1" />
                          <small className="text-muted">{item.location}</small>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="fw-bold text-primary">
                          {formatPrice(item.price)}
                        </div>
                        {item.originalPrice > item.price && (
                          <small className="text-muted text-decoration-line-through">
                            {formatPrice(item.originalPrice)}
                          </small>
                        )}
                      </div>
                    </div>

                    <p className="small text-muted mb-3">{item.description}</p>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex align-items-center">
                        <img
                          src={item.seller.avatar}
                          alt={item.seller.name}
                          className="rounded-circle me-2"
                          style={{ width: "24px", height: "24px" }}
                        />
                        <div>
                          <small className="fw-medium">
                            {item.seller.name}
                          </small>
                          {item.seller.verified && (
                            <Badge bg="success" size="sm" className="ms-1">
                              ✓
                            </Badge>
                          )}
                        </div>
                      </div>
                      <small className="text-muted">{item.postedDate}</small>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleViewItem(item)}
                        >
                          View Details
                        </Button>
                        {item.negotiable && (
                          <Badge bg="info" size="sm">
                            Negotiable
                          </Badge>
                        )}
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                          <FaShare />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item
                            onClick={() => handleShare(item.id, "facebook")}
                          >
                            <FaFacebook className="me-2" />
                            Facebook
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => handleShare(item.id, "twitter")}
                          >
                            <FaTwitter className="me-2" />
                            Twitter
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => handleShare(item.id, "whatsapp")}
                          >
                            <FaWhatsapp className="me-2" />
                            WhatsApp
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => handleShare(item.id, "telegram")}
                          >
                            <FaTelegram className="me-2" />
                            Telegram
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Item Detail Modal */}
      {selectedItem && (
        <Modal
          show={!!selectedItem}
          onHide={() => setSelectedItem(null)}
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedItem.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <img
                  src={selectedItem.images[0]}
                  alt={selectedItem.title}
                  className="img-fluid rounded"
                />
              </Col>
              <Col md={6}>
                <h5>{selectedItem.title}</h5>
                <div className="d-flex align-items-center mb-3">
                  <div className="fw-bold text-primary fs-4 me-3">
                    {formatPrice(selectedItem.price)}
                  </div>
                  {selectedItem.originalPrice > selectedItem.price && (
                    <small className="text-muted text-decoration-line-through">
                      {formatPrice(selectedItem.originalPrice)}
                    </small>
                  )}
                </div>

                <div className="mb-3">
                  <Badge bg="secondary" className="me-2">
                    {selectedItem.category}
                  </Badge>
                  <Badge bg="info" className="me-2">
                    {selectedItem.condition}
                  </Badge>
                  {selectedItem.negotiable && (
                    <Badge bg="warning">Negotiable</Badge>
                  )}
                </div>

                <p className="text-muted">{selectedItem.description}</p>

                <div className="d-flex align-items-center mb-3">
                  <img
                    src={selectedItem.seller.avatar}
                    alt={selectedItem.seller.name}
                    className="rounded-circle me-3"
                    style={{ width: "40px", height: "40px" }}
                  />
                  <div>
                    <div className="fw-medium">{selectedItem.seller.name}</div>
                    <div className="d-flex align-items-center">
                      <FaUser className="text-warning me-1" />
                      <small>{selectedItem.seller.rating}/5.0</small>
                      {selectedItem.seller.verified && (
                        <Badge bg="success" size="sm" className="ms-2">
                          Verified Seller
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <Button variant="primary" className="flex-grow-1">
                    Contact Seller
                  </Button>
                  <Button variant="outline-primary">
                    <FaHeart />
                  </Button>
                </div>
              </Col>
            </Row>
          </Modal.Body>
        </Modal>
      )}

      {/* Create Listing Modal */}
      <Modal
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Create New Listing</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Item Title</Form.Label>
                  <Form.Control type="text" placeholder="Enter item title" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select>
                    <option>Select Category</option>
                    {categories.slice(1).map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Describe your item..."
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price (KES)</Form.Label>
                  <Form.Control type="number" placeholder="Enter price" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter location" />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Price is negotiable"
                defaultChecked
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Upload Images</Form.Label>
              <Form.Control type="file" multiple accept="image/*" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">Create Listing</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Marketplace;
