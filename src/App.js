import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import Community from "./components/Community";
import Chat from "./components/Chat";
import AudioRooms from "./components/AudioRooms";
import Campaigns from "./components/Campaigns";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import Polls from "./components/Polls";
import NewsFeed from "./components/NewsFeed";
import Marketplace from "./components/Marketplace";
import Jobs from "./components/Jobs";
import ActiveCampaigns from "./components/ActiveCampaigns";
import FacebookLayout from "./components/FacebookLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Context
import { AuthProvider } from "./context/AuthContext";
import { ChatProvider } from "./context/ChatContext";
import { useAuth } from "./context/AuthContext";

const AppContent = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="App">
      {isAuthenticated && <Navigation />}

      <main className="py-4">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Home />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/community"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Community />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Chat />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/audio-rooms"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <AudioRooms />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/campaigns"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Campaigns />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/polls"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Polls />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/newsfeed"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <NewsFeed />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/marketplace"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Marketplace />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <Jobs />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/active-campaigns"
            element={
              <ProtectedRoute>
                <FacebookLayout>
                  <ActiveCampaigns />
                </FacebookLayout>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <AppContent />
      </ChatProvider>
    </AuthProvider>
  );
}

export default App;
