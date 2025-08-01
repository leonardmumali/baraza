import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is logged in (you can implement your own auth logic)
    const token = localStorage.getItem("authToken");
    const userRole = localStorage.getItem("userRole");

    if (token) {
      setIsAuthenticated(true);
      // You can fetch user data here
      const userData = {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        avatar: "https://picsum.photos/150/150?random=1", // Using Picsum instead of via.placeholder
        role: userRole || "community_member",
        tribe: "Kikuyu",
        region: "Central Kenya",
        occupation: "Farmer",
        interests: ["Community Development", "Agriculture"],
        followers: 45,
        following: 23,
        badges: ["Village Elder", "Youth Leader"],
      };

      setCurrentUser(userData);
      setIsAdmin(userRole === "admin");
    }
  }, []);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setCurrentUser(userData);
    setIsAdmin(userData.role === "admin");
    localStorage.setItem("authToken", "dummy-token");
    localStorage.setItem("userRole", userData.role);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setIsAdmin(false);
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
  };

  const value = {
    isAuthenticated,
    currentUser,
    isAdmin,
    handleLogin,
    handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
