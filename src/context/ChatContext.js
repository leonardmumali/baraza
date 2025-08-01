import React, { createContext, useContext, useState, useEffect } from 'react';
import io from 'socket.io-client';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState(null);

  useEffect(() => {
    // Only initialize socket if we're in a browser environment
    if (typeof window !== 'undefined') {
      // Initialize socket connection with error handling
      const newSocket = io('http://localhost:3001', {
        transports: ['websocket', 'polling'],
        autoConnect: false,
        timeout: 5000,
        reconnection: false // Disable auto-reconnection to prevent spam
      });

      newSocket.on('connect', () => {
        setIsConnected(true);
        setConnectionError(null);
        console.log('Connected to chat server');
      });

      newSocket.on('disconnect', () => {
        setIsConnected(false);
        console.log('Disconnected from chat server');
      });

      newSocket.on('connect_error', (error) => {
        setIsConnected(false);
        setConnectionError('Unable to connect to chat server. Please check if the server is running.');
        console.log('Connection error:', error.message);
      });

      newSocket.on('message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      newSocket.on('userList', (users) => {
        setOnlineUsers(users);
      });

      setSocket(newSocket);

      return () => {
        if (newSocket) {
          newSocket.close();
        }
      };
    }
  }, []);

  const sendMessage = (message) => {
    if (socket && isConnected) {
      socket.emit('message', message);
    } else {
      console.warn('Cannot send message: not connected to server');
    }
  };

  const joinRoom = (roomId) => {
    if (socket && isConnected) {
      socket.emit('joinRoom', roomId);
    }
  };

  const leaveRoom = (roomId) => {
    if (socket && isConnected) {
      socket.emit('leaveRoom', roomId);
    }
  };

  const connect = () => {
    if (socket && !isConnected) {
      socket.connect();
    }
  };

  const disconnect = () => {
    if (socket) {
      socket.disconnect();
    }
  };

  const value = {
    socket,
    messages,
    onlineUsers,
    isConnected,
    connectionError,
    sendMessage,
    joinRoom,
    leaveRoom,
    connect,
    disconnect
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}; 