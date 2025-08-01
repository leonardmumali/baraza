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
  Image,
  ListGroup,
} from "react-bootstrap";
import {
  FaUser,
  FaEdit,
  FaCamera,
  FaHeart,
  FaComment,
  FaShare,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
  FaUsers,
  FaUserPlus,
  FaUserCheck,
  FaImage,
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaStar,
  FaHome,
  FaStore,
  FaUsers as FaGroups,
  FaBirthdayCake,
  FaComments,
  FaBell,
  FaUserFriends,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState("posts");

  // Mock user data
  const user = currentUser || {
    id: 1,
    name: "John Doe",
    phone: "+254700123456",
    email: "john@example.com",
    avatar: "https://picsum.photos/150/150?random=2",
    coverImage: "https://picsum.photos/800/200?random=3",
    role: "community_member",
    tribe: "Kikuyu",
    region: "Central Kenya",
    occupation: "Farmer",
    interests: ["Community Development", "Agriculture"],
    followers: 45,
    following: 23,
    badges: ["Village Elder", "Youth Leader"],
    bio: "Passionate community leader dedicated to fostering growth and unity in our village.",
  };

  const posts = [
    {
      id: 1,
      content:
        "Great community meeting today! We discussed the new water project and everyone was very engaged.",
      image: "https://picsum.photos/400/300?random=4",
      likes: 12,
      comments: 5,
      shares: 3,
      timestamp: "2 hours ago",
      liked: false,
    },
    {
      id: 2,
      content:
        "Harvest season is here! Our community farm is doing well this year.",
      image: "https://picsum.photos/400/300?random=5",
      likes: 8,
      comments: 3,
      shares: 1,
      timestamp: "1 day ago",
      liked: true,
    },
  ];

  const followers = [
    {
      id: 1,
      name: "Jane Smith",
      avatar: "https://picsum.photos/50/50?random=6",
      mutual: true,
    },
    {
      id: 2,
      name: "Mike Johnson",
      avatar: "https://picsum.photos/50/50?random=7",
      mutual: false,
    },
    {
      id: 3,
      name: "Sarah Wilson",
      avatar: "https://picsum.photos/50/50?random=8",
      mutual: true,
    },
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setShowImageModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLike = (postId) => {
    // Toggle like status
    console.log(`Toggled like for post ${postId}`);
  };

  const handleShare = (postId, platform) => {
    const post = posts.find((p) => p.id === postId);
    const shareText = `${post.content} - Shared from The Baraza`;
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

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    console.log(`${isFollowing ? "Unfollowed" : "Followed"} ${user.name}`);
  };

  return (
    <Container fluid>
      {/* Cover Image */}
      <Row className="mb-4">
        <Col>
          <div className="position-relative">
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-100"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="position-absolute top-0 end-0 m-3">
              <Button variant="light" size="sm">
                <FaCamera className="me-1" />
                Change Cover
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Profile Info */}
      <Row className="mb-4">
        <Col lg={8}>
          <div className="d-flex align-items-start">
            <div className="position-relative me-4">
              <img
                src={user.avatar}
                alt="Profile"
                className="rounded-circle"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />
              <Button
                variant="primary"
                size="sm"
                className="position-absolute bottom-0 end-0"
                onClick={() => document.getElementById("avatar-upload").click()}
              >
                <FaCamera />
              </Button>
              <input
                type="file"
                id="avatar-upload"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: "none" }}
              />
            </div>
            <div className="flex-grow-1">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <h3 className="mb-1">{user.name}</h3>
                  <p className="text-muted mb-2">{user.bio}</p>
                  <div className="d-flex align-items-center mb-2">
                    <FaMapMarkerAlt className="me-2 text-muted" />
                    <span className="me-3">{user.region}</span>
                    <FaBriefcase className="me-2 text-muted" />
                    <span>{user.occupation}</span>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <Button
                    variant={isFollowing ? "outline-secondary" : "primary"}
                    onClick={handleFollow}
                  >
                    {isFollowing ? (
                      <>
                        <FaUserCheck className="me-1" />
                        Following
                      </>
                    ) : (
                      <>
                        <FaUserPlus className="me-1" />
                        Follow
                      </>
                    )}
                  </Button>
                  <Button variant="outline-primary">
                    <FaEdit className="me-1" />
                    Edit Profile
                  </Button>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <div className="me-4">
                  <strong>{user.followers}</strong> followers
                </div>
                <div className="me-4">
                  <strong>{user.following}</strong> following
                </div>
                <div>
                  {user.badges.map((badge, index) => (
                    <Badge key={index} bg="warning" className="me-1">
                      {badge}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4}>
          <Card>
            <Card.Header>
              <h6 className="mb-0">Contact Info</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-2">
                <FaUser className="me-2 text-muted" />
                <span>{user.phone}</span>
              </div>
              <div className="mb-2">
                <FaUser className="me-2 text-muted" />
                <span>{user.email}</span>
              </div>
              <div className="mb-2">
                <FaGraduationCap className="me-2 text-muted" />
                <span>{user.tribe}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Profile Navigation */}
      <Row className="mt-4">
        <Col>
          <Card>
            <Card.Body className="py-2">
              <div className="d-flex justify-content-center">
                <Button variant="link" className="text-decoration-none mx-3">
                  <FaHome className="me-2" />
                  Home
                </Button>
                <Button variant="link" className="text-decoration-none mx-3">
                  <FaImage className="me-2" />
                  Photos
                </Button>
                <Button variant="link" className="text-decoration-none mx-3">
                  <FaStore className="me-2" />
                  Marketplace
                </Button>
                <Button variant="link" className="text-decoration-none mx-3">
                  <FaGroups className="me-2" />
                  Groups
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tabs */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <Nav
                variant="tabs"
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
              >
                <Nav.Item>
                  <Nav.Link eventKey="posts">Posts</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="followers">Followers</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="following">Following</Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Header>
            <Card.Body>
              {activeTab === "posts" && (
                <div>
                  {posts.map((post) => (
                    <Card key={post.id} className="mb-3">
                      <Card.Body>
                        <div className="d-flex align-items-center mb-3">
                          <img
                            src={user.avatar}
                            alt="Profile"
                            className="rounded-circle me-3"
                            style={{ width: "40px", height: "40px" }}
                          />
                          <div>
                            <strong>{user.name}</strong>
                            <br />
                            <small className="text-muted">
                              {post.timestamp}
                            </small>
                          </div>
                        </div>
                        <p className="mb-3">{post.content}</p>
                        {post.image && (
                          <img
                            src={post.image}
                            alt="Post"
                            className="img-fluid rounded mb-3"
                            style={{ maxHeight: "300px", objectFit: "cover" }}
                          />
                        )}
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="d-flex gap-3">
                            <Button
                              variant="link"
                              className="text-decoration-none p-0"
                              onClick={() => handleLike(post.id)}
                            >
                              <FaHeart
                                className={`me-1 ${
                                  post.liked ? "text-danger" : "text-muted"
                                }`}
                              />
                              {post.likes}
                            </Button>
                            <Button
                              variant="link"
                              className="text-decoration-none p-0"
                            >
                              <FaComment className="me-1 text-muted" />
                              {post.comments}
                            </Button>
                            <div className="dropdown">
                              <Button
                                variant="link"
                                className="text-decoration-none p-0 dropdown-toggle"
                                data-bs-toggle="dropdown"
                              >
                                <FaShare className="me-1 text-muted" />
                                {post.shares}
                              </Button>
                              <ul className="dropdown-menu">
                                <li>
                                  <Button
                                    variant="link"
                                    className="dropdown-item"
                                    onClick={() =>
                                      handleShare(post.id, "facebook")
                                    }
                                  >
                                    <FaFacebook className="me-2" />
                                    Share on Facebook
                                  </Button>
                                </li>
                                <li>
                                  <Button
                                    variant="link"
                                    className="dropdown-item"
                                    onClick={() =>
                                      handleShare(post.id, "twitter")
                                    }
                                  >
                                    <FaTwitter className="me-2" />
                                    Share on Twitter
                                  </Button>
                                </li>
                                <li>
                                  <Button
                                    variant="link"
                                    className="dropdown-item"
                                    onClick={() =>
                                      handleShare(post.id, "whatsapp")
                                    }
                                  >
                                    <FaWhatsapp className="me-2" />
                                    Share on WhatsApp
                                  </Button>
                                </li>
                                <li>
                                  <Button
                                    variant="link"
                                    className="dropdown-item"
                                    onClick={() =>
                                      handleShare(post.id, "telegram")
                                    }
                                  >
                                    <FaTelegram className="me-2" />
                                    Share on Telegram
                                  </Button>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === "followers" && (
                <div>
                  <h6>Followers ({followers.length})</h6>
                  <ListGroup>
                    {followers.map((follower) => (
                      <ListGroup.Item
                        key={follower.id}
                        className="d-flex justify-content-between align-items-center"
                      >
                        <div className="d-flex align-items-center">
                          <img
                            src={follower.avatar}
                            alt="Profile"
                            className="rounded-circle me-3"
                            style={{ width: "40px", height: "40px" }}
                          />
                          <div>
                            <strong>{follower.name}</strong>
                            {follower.mutual && (
                              <Badge bg="info" className="ms-2">
                                Mutual
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Button size="sm" variant="outline-primary">
                          Follow
                        </Button>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </div>
              )}

              {activeTab === "following" && (
                <div>
                  <h6>Following ({user.following})</h6>
                  <p className="text-muted">
                    You are following {user.following} people
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Image Upload Modal */}
      <Modal show={showImageModal} onHide={() => setShowImageModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Upload Profile Picture</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedImage && (
            <div className="text-center">
              <img
                src={selectedImage}
                alt="Preview"
                className="img-fluid rounded mb-3"
                style={{ maxHeight: "300px" }}
              />
              <p>This will be your new profile picture</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowImageModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              // Handle image upload
              console.log("Uploading image...");
              setShowImageModal(false);
            }}
          >
            Upload Picture
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Profile;
