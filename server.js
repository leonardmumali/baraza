const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Enable CORS
app.use(cors());

// Store connected users
const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Handle user joining
  socket.on("join", (userData) => {
    connectedUsers.set(socket.id, userData);
    io.emit("userList", Array.from(connectedUsers.values()));
  });

  // Handle messages
  socket.on("message", (message) => {
    io.emit("message", {
      ...message,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    });
  });

  // Handle room joining
  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  // Handle room leaving
  socket.on("leaveRoom", (roomId) => {
    socket.leave(roomId);
    console.log(`User ${socket.id} left room ${roomId}`);
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    connectedUsers.delete(socket.id);
    io.emit("userList", Array.from(connectedUsers.values()));
  });
});

// Basic health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", connectedUsers: connectedUsers.size });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server ready for connections`);
});
