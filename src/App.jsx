import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import {
  Dashboard,
  Deposit,
  Faq,
  Fee,
  Landing,
  Profile,
  Settings,
  Signin,
  Signup,
  Withdraw,
} from "./pages";

import { Authnav, Footer, Navbar } from "./components";
import { getAccessToken } from "./utils/utils";
import Notification from "./pages/Notification";

// Protect authenticated pages
const ProtectedRoute = ({ children }) => {
  const accessToken = getAccessToken();

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Keep authenticated users out of login/register pages
const GuestRoute = ({ children }) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const App = () => {
  const accessToken = getAccessToken();

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      {accessToken ? <Authnav /> : <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
              <Signin />
            </GuestRoute>
          }
        />

        <Route
          path="/register"
          element={
            <GuestRoute>
              <Signup />
            </GuestRoute>
          }
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/deposit"
          element={
            <ProtectedRoute>
              <Deposit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/withdraw"
          element={
            <ProtectedRoute>
              <Withdraw />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/faq"
          element={
            <ProtectedRoute>
              <Faq />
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
          path="/complete/:fee"
          element={
            <ProtectedRoute>
              <Fee />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notification/:id"
          element={
            <ProtectedRoute>
              <Notification />
            </ProtectedRoute>
          }
        />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
