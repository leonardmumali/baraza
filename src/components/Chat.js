import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  ListGroup,
  Badge,
} from "react-bootstrap";
import {
  FaPaperPlane,
  FaUsers,
  FaCircle,
  FaArrowLeft,
  FaUser,
} from "react-icons/fa";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";

const Chat = () => {
  const { messages, sendMessage, isConnected, connect } = useChat();
  const { currentUser } = useAuth();
  const [newMessage, setNewMessage] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("general");
  const [privateChats, setPrivateChats] = useState({});
  const [activePrivateChat, setActivePrivateChat] = useState(null);
  const [showPrivateChat, setShowPrivateChat] = useState(false);
  const messagesEndRef = useRef(null);

  const chatRooms = [
    { id: "general", name: "General", unread: 0 },
    { id: "announcements", name: "Announcements", unread: 3 },
    { id: "youth", name: "Youth Group", unread: 0 },
    { id: "elders", name: "Elders Council", unread: 1 },
    { id: "women", name: "Women Group", unread: 0 },
  ];

  const onlineUsers = [
    {
      id: 1,
      name: "Sarah Muthoni",
      avatar: "https://picsum.photos/32/32?random=19",
      online: true,
    },
    {
      id: 2,
      name: "James Kiprop",
      avatar: "https://picsum.photos/32/32?random=20",
      online: true,
    },
    {
      id: 3,
      name: "Mary Wanjiku",
      avatar: "https://picsum.photos/32/32?random=21",
      online: false,
    },
    {
      id: 4,
      name: "John Kamau",
      avatar: "https://picsum.photos/32/32?random=22",
      online: true,
    },
  ];

  useEffect(() => {
    if (!isConnected) {
      connect();
    }
  }, [isConnected, connect]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const messageData = {
        text: newMessage,
        room: showPrivateChat
          ? `private_${activePrivateChat.id}`
          : selectedRoom,
        sender: currentUser?.name || "Anonymous",
        timestamp: new Date().toISOString(),
        isPrivate: showPrivateChat,
        recipient: showPrivateChat ? activePrivateChat.name : null,
      };

      sendMessage(messageData);
      setNewMessage("");
    }
  };

  const handleUserClick = (user) => {
    if (!user.online) return;

    // Create or get existing private chat
    const chatId = `private_${user.id}`;
    if (!privateChats[chatId]) {
      setPrivateChats((prev) => ({
        ...prev,
        [chatId]: {
          id: chatId,
          user: user,
          messages: [],
          unread: 0,
        },
      }));
    }

    setActivePrivateChat(user);
    setShowPrivateChat(true);
  };

  const handleBackToRooms = () => {
    setShowPrivateChat(false);
    setActivePrivateChat(null);
  };

  const filteredMessages = messages.filter((msg) => {
    if (showPrivateChat) {
      return msg.room === `private_${activePrivateChat?.id}`;
    }
    return msg.room === selectedRoom;
  });

  const getCurrentChatName = () => {
    if (showPrivateChat && activePrivateChat) {
      return `Chat with ${activePrivateChat.name}`;
    }
    return chatRooms.find((r) => r.id === selectedRoom)?.name;
  };

  return (
    <Container fluid>
      <Row>
        <Col lg={8}>
          <Card className="h-100">
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  {showPrivateChat && (
                    <Button
                      variant="link"
                      className="p-0 me-2"
                      onClick={handleBackToRooms}
                    >
                      <FaArrowLeft />
                    </Button>
                  )}
                  <h5 className="mb-0">{getCurrentChatName()}</h5>
                </div>
                <div className="d-flex align-items-center">
                  <FaCircle
                    className={`me-2 ${
                      isConnected ? "text-success" : "text-danger"
                    }`}
                    size={8}
                  />
                  <small className="text-muted">
                    {isConnected ? "Connected" : "Disconnected"}
                  </small>
                </div>
              </div>
            </Card.Header>
            <Card.Body
              className="d-flex flex-column"
              style={{ height: "60vh" }}
            >
              <div className="flex-grow-1 overflow-auto mb-3">
                {filteredMessages.length === 0 ? (
                  <div className="text-center text-muted mt-4">
                    <p>
                      {showPrivateChat
                        ? `Start a conversation with ${activePrivateChat?.name}!`
                        : "No messages yet. Start the conversation!"}
                    </p>
                  </div>
                ) : (
                  filteredMessages.map((message, index) => (
                    <div
                      key={index}
                      className={`chat-message ${
                        message.sender === currentUser?.name ? "own" : ""
                      }`}
                    >
                      <div className="d-flex align-items-start">
                        <img
                          src="https://picsum.photos/32/32?random=28"
                          alt="User"
                          className="rounded-circle me-2"
                          style={{ width: "32px", height: "32px" }}
                        />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <small className="fw-bold">{message.sender}</small>
                            <small className="text-muted">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </small>
                          </div>
                          <p className="mb-0">{message.text}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              <Form onSubmit={handleSendMessage}>
                <div className="d-flex gap-2">
                  <Form.Control
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={
                      showPrivateChat
                        ? `Message ${activePrivateChat?.name}...`
                        : "Type your message..."
                    }
                    disabled={!isConnected}
                  />
                  <Button
                    type="submit"
                    disabled={!isConnected || !newMessage.trim()}
                  >
                    <FaPaperPlane />
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="h-100">
            {!showPrivateChat ? (
              <>
                <Card.Header>
                  <h5 className="mb-0">Chat Rooms</h5>
                </Card.Header>
                <Card.Body className="p-0">
                  <ListGroup variant="flush">
                    {chatRooms.map((room) => (
                      <ListGroup.Item
                        key={room.id}
                        action
                        active={selectedRoom === room.id}
                        onClick={() => setSelectedRoom(room.id)}
                        className="d-flex justify-content-between align-items-center"
                      >
                        <span>{room.name}</span>
                        {room.unread > 0 && (
                          <Badge bg="danger" pill>
                            {room.unread}
                          </Badge>
                        )}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>

                <Card.Header className="border-top">
                  <h5 className="mb-0">
                    <FaUsers className="me-2" />
                    Online Users
                  </h5>
                </Card.Header>
                <Card.Body className="p-0">
                  <ListGroup variant="flush">
                    {onlineUsers.map((user) => (
                      <ListGroup.Item
                        key={user.id}
                        className="d-flex align-items-center"
                        action={user.online}
                        onClick={() => handleUserClick(user)}
                        style={{ cursor: user.online ? "pointer" : "default" }}
                      >
                        <div className="position-relative me-3">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="rounded-circle"
                            style={{ width: "40px", height: "40px" }}
                          />
                          <FaCircle
                            className={`position-absolute bottom-0 end-0 ${
                              user.online ? "text-success" : "text-muted"
                            }`}
                            size={12}
                            style={{ transform: "translate(25%, 25%)" }}
                          />
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-bold">{user.name}</div>
                          <small className="text-muted">
                            {user.online ? "Online" : "Offline"}
                          </small>
                        </div>
                        {user.online && (
                          <FaUser className="text-primary" size={14} />
                        )}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
              </>
            ) : (
              <>
                <Card.Header>
                  <h5 className="mb-0">Private Chats</h5>
                </Card.Header>
                <Card.Body className="p-0">
                  <ListGroup variant="flush">
                    {Object.values(privateChats).map((chat) => (
                      <ListGroup.Item
                        key={chat.id}
                        action
                        active={activePrivateChat?.id === chat.user.id}
                        onClick={() => {
                          setActivePrivateChat(chat.user);
                          setShowPrivateChat(true);
                        }}
                        className="d-flex align-items-center"
                      >
                        <div className="position-relative me-3">
                          <img
                            src={chat.user.avatar}
                            alt={chat.user.name}
                            className="rounded-circle"
                            style={{ width: "40px", height: "40px" }}
                          />
                          <FaCircle
                            className={`position-absolute bottom-0 end-0 ${
                              chat.user.online ? "text-success" : "text-muted"
                            }`}
                            size={12}
                            style={{ transform: "translate(25%, 25%)" }}
                          />
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-bold">{chat.user.name}</div>
                          <small className="text-muted">
                            {chat.user.online ? "Online" : "Offline"}
                          </small>
                        </div>
                        {chat.unread > 0 && (
                          <Badge bg="danger" pill>
                            {chat.unread}
                          </Badge>
                        )}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Chat;
