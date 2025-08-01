import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Modal,
  Badge,
  Dropdown,
  Nav,
  ListGroup,
  Alert,
} from "react-bootstrap";
import {
  FaImage,
  FaHeart,
  FaComment,
  FaShare,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
  FaSmile,
  FaMapMarkerAlt,
  FaUser,
  FaEllipsisH,
  FaNewspaper,
  FaFilter,
  FaSearch,
  FaHashtag,
  FaUsers,
  FaBullhorn,
  FaCalendarAlt,
  FaBookmark,
  FaEye,
  FaThumbsUp,
  FaCommentDots,
  FaShareAlt,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const NewsFeed = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [postContent, setPostContent] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  const posts = [
    {
      id: 1,
      user: {
        name: "John Doe",
        avatar: "https://picsum.photos/50/50?random=9",
        role: "Village Elder",
      },
      content:
        "Great community meeting today! We discussed the new water project and everyone was very engaged. Looking forward to seeing the progress.",
      image: "https://picsum.photos/600/400?random=10",
      likes: 12,
      comments: 5,
      shares: 3,
      timestamp: "2 hours ago",
      liked: false,
      category: "Community",
    },
    {
      id: 2,
      user: {
        name: "Jane Smith",
        avatar: "https://picsum.photos/50/50?random=11",
        role: "Youth Leader",
      },
      content:
        "Youth empowerment program registration is now open! Don't miss this opportunity to learn new skills.",
      image: "https://picsum.photos/600/400?random=12",
      likes: 8,
      comments: 3,
      shares: 1,
      timestamp: "4 hours ago",
      liked: true,
      category: "Youth",
    },
    {
      id: 3,
      user: {
        name: "Chief Office",
        avatar: "https://picsum.photos/50/50?random=13",
        role: "Administrator",
      },
      content:
        "Important announcement: Road construction will begin next week. Please cooperate with the construction team.",
      image: null,
      likes: 15,
      comments: 7,
      shares: 5,
      timestamp: "1 day ago",
      liked: false,
      category: "Announcement",
    },
  ];

  // Categories for filtering
  const categories = [
    {
      id: "all",
      name: "All Posts",
      icon: <FaNewspaper />,
      count: posts.length,
    },
    {
      id: "community",
      name: "Community",
      icon: <FaUsers />,
      count: posts.filter((p) => p.category === "Community").length,
    },
    {
      id: "youth",
      name: "Youth",
      icon: <FaUsers />,
      count: posts.filter((p) => p.category === "Youth").length,
    },
    {
      id: "announcement",
      name: "Announcements",
      icon: <FaBullhorn />,
      count: posts.filter((p) => p.category === "Announcement").length,
    },
    { id: "politics", name: "Politics", icon: <FaBullhorn />, count: 0 },
    { id: "development", name: "Development", icon: <FaUsers />, count: 0 },
  ];

  // Trending topics
  const trendingTopics = [
    { name: "#CommunityDevelopment", posts: 45 },
    { name: "#YouthEmpowerment", posts: 32 },
    { name: "#LocalPolitics", posts: 28 },
    { name: "#Infrastructure", posts: 23 },
    { name: "#Education", posts: 19 },
  ];

  // Filter and sort posts
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "all" ||
      post.category.toLowerCase() === selectedCategory;
    const matchesSearch =
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.user.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLike = (postId) => {
    // Toggle like status
    console.log(`Toggled like for post ${postId}`);
  };

  const handleComment = (postId) => {
    // Handle comment
    console.log(`Comment on post ${postId}`);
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

  const handleCreatePost = () => {
    // Handle post creation
    console.log("Creating post:", {
      content: postContent,
      image: selectedFile,
    });
    setShowPostModal(false);
    setPostContent("");
    setSelectedImage(null);
    setSelectedFile(null);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Community":
        return "primary";
      case "Youth":
        return "success";
      case "Announcement":
        return "warning";
      case "Development":
        return "info";
      default:
        return "secondary";
    }
  };

  return (
    <Container fluid>
      <Row>
        {/* Main Content Area */}
        <Col>
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h2 className="d-flex align-items-center">
                  <FaNewspaper className="me-2" />
                  Community News Feed
                </h2>
                <p className="text-muted mb-0">
                  Stay updated with community news and activities
                </p>
              </div>
              <div className="d-flex gap-2">
                <Button variant="outline-primary" size="sm">
                  <FaFilter className="me-1" />
                  Filter
                </Button>
                <Button variant="outline-secondary" size="sm">
                  <FaBookmark className="me-1" />
                  Saved
                </Button>
              </div>
            </div>

            {filteredPosts.length === 0 && (
              <Alert variant="info">
                <FaSearch className="me-2" />
                No posts found matching your criteria.
              </Alert>
            )}
          </div>

          {/* Create Post */}
          {isAuthenticated && (
            <Card className="mb-4">
              <Card.Body>
                <div className="d-flex align-items-start">
                  <img
                    src={
                      currentUser?.avatar ||
                      "https://picsum.photos/50/50?random=25"
                    }
                    alt="Profile"
                    className="rounded-circle me-3"
                    style={{ width: "50px", height: "50px" }}
                  />
                  <div className="flex-grow-1">
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="What's happening in your community?"
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      className="mb-3"
                    />
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() =>
                            document.getElementById("post-image-upload").click()
                          }
                        >
                          <FaImage className="me-1" />
                          Photo
                        </Button>
                        <Button variant="outline-secondary" size="sm">
                          <FaMapMarkerAlt className="me-1" />
                          Location
                        </Button>
                        <Button variant="outline-secondary" size="sm">
                          <FaSmile className="me-1" />
                          Feeling
                        </Button>
                      </div>
                      <Button
                        variant="primary"
                        onClick={() => setShowPostModal(true)}
                        disabled={!postContent.trim()}
                      >
                        Post
                      </Button>
                    </div>
                    <input
                      type="file"
                      id="post-image-upload"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: "none" }}
                    />
                  </div>
                </div>
              </Card.Body>
            </Card>
          )}

          {/* Posts */}
          {filteredPosts.map((post) => (
            <Card key={post.id} className="mb-4">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center">
                    <img
                      src={post.user.avatar}
                      alt="Profile"
                      className="rounded-circle me-3"
                      style={{ width: "50px", height: "50px" }}
                    />
                    <div>
                      <div className="d-flex align-items-center">
                        <strong>{post.user.name}</strong>
                        <Badge
                          bg={getCategoryColor(post.category)}
                          className="ms-2"
                        >
                          {post.category}
                        </Badge>
                      </div>
                      <small className="text-muted">
                        {post.user.role} • {post.timestamp}
                      </small>
                    </div>
                  </div>
                  <Dropdown>
                    <Dropdown.Toggle variant="link" className="text-muted">
                      <FaEllipsisH />
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item>Report</Dropdown.Item>
                      <Dropdown.Item>Hide</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>

                <p className="mb-3">{post.content}</p>

                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="img-fluid rounded mb-3"
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                  />
                )}

                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex gap-3">
                    <Button
                      variant="link"
                      className="text-decoration-none p-0"
                      onClick={() => handleLike(post.id)}
                    >
                      <FaThumbsUp
                        className={`me-1 ${
                          post.liked ? "text-danger" : "text-muted"
                        }`}
                      />
                      {post.likes}
                    </Button>
                    <Button
                      variant="link"
                      className="text-decoration-none p-0"
                      onClick={() => handleComment(post.id)}
                    >
                      <FaCommentDots className="me-1 text-muted" />
                      {post.comments}
                    </Button>
                    <Button variant="link" className="text-decoration-none p-0">
                      <FaEye className="me-1 text-muted" />
                      View
                    </Button>
                    <Dropdown>
                      <Button
                        variant="link"
                        className="text-decoration-none p-0 dropdown-toggle"
                        data-bs-toggle="dropdown"
                      >
                        <FaShareAlt className="me-1 text-muted" />
                        Share
                      </Button>
                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => handleShare(post.id, "facebook")}
                        >
                          <FaFacebook className="me-2" />
                          Share on Facebook
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleShare(post.id, "twitter")}
                        >
                          <FaTwitter className="me-2" />
                          Share on Twitter
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleShare(post.id, "whatsapp")}
                        >
                          <FaWhatsapp className="me-2" />
                          Share on WhatsApp
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleShare(post.id, "telegram")}
                        >
                          <FaTelegram className="me-2" />
                          Share on Telegram
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>

      {/* Create Post Modal */}
      <Modal
        show={showPostModal}
        onHide={() => setShowPostModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Create Post</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex align-items-start mb-3">
            <img
              src={
                currentUser?.avatar || "https://picsum.photos/50/50?random=26"
              }
              alt="Profile"
              className="rounded-circle me-3"
              style={{ width: "50px", height: "50px" }}
            />
            <div className="flex-grow-1">
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="What's happening in your community?"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
            </div>
          </div>

          {selectedImage && (
            <div className="text-center mb-3">
              <img
                src={selectedImage}
                alt="Preview"
                className="img-fluid rounded"
                style={{ maxHeight: "300px" }}
              />
            </div>
          )}

          <div className="d-flex gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() =>
                document.getElementById("modal-image-upload").click()
              }
            >
              <FaImage className="me-1" />
              Add Photo
            </Button>
            <Button variant="outline-secondary" size="sm">
              <FaMapMarkerAlt className="me-1" />
              Add Location
            </Button>
            <Button variant="outline-secondary" size="sm">
              <FaSmile className="me-1" />
              Add Feeling
            </Button>
          </div>

          <input
            type="file"
            id="modal-image-upload"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPostModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleCreatePost}
            disabled={!postContent.trim()}
          >
            Post
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default NewsFeed;
