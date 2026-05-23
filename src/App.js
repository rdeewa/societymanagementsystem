import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import Login from "./Components/Login.jsx";
import BackButtonHandler from "./Components/BackButtonHandler.jsx";
import MainLayout from "./Components/MainLayout.jsx";
import Home from "./Components/Home.jsx";
import TenantDetails from "./Components/TenantDetails.jsx";
import Bills from "./Components/Bills.jsx";
import Complaints from "./Components/Complaints.jsx";
import Settings from "./Components/Settings.jsx";
import Profile from "./Components/Profile.jsx";
import ChangePassword from "./Components/ChangePassword.jsx";
import Flat from "./Components/Flat.jsx";
import BillDetails from "./Components/BillDetails.jsx";
import PaymentInfo from "./Components/PaymentInfo.jsx";
import MaintenanceBills from "./Components/MaintenanceBills.jsx";
import PaymentUpdate from "./Components/PaymentUpdate.jsx";
import AddComplaint from "./Components/AddComplaint.jsx";
import Notices from "./Components/Notices.jsx";
import Events from "./Components/Events.jsx";

// ----------------- Protected Route -----------------
const isAuthenticated = () => {
  try {
    const owner = localStorage.getItem("owner");

    return owner && JSON.parse(owner);

  } catch {
    return false;
  }
};

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

const PreventAuthAccess = ({ children }) => {
  return isAuthenticated() ? <Navigate to="/home" replace /> : children;
};

// ----------------- ToastButton Component -----------------
// This wraps any button to prevent double clicks while toast is active
const TOAST_ID = "singleton-toast";

const ToastButton = ({ onClick, children, className }) => {
  const [disabled, setDisabled] = useState(false);

  const handleClick = () => {
    if (disabled) return; // Ignore clicks if already clicked

    // Disable button immediately
    setDisabled(true);

    // Show toast
    toast("Action performed!", {
      toastId: TOAST_ID,
      autoClose: 2500,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: false,
      onClose: () => setDisabled(false), // Re-enable button when toast disappears
    });

    // Call original button action
    onClick?.();
  };

  return (
    <button disabled={disabled} onClick={handleClick} className={className}>
      {children}
    </button>
  );
};

// ----------------- App Component -----------------
function App() {
  return (
    <Router>
      {/* Handle device back button */}
      <BackButtonHandler />

      {/* Toast notifications */}
      <ToastContainer
        position="top-center"
        limit={1}
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable={false}
      />

      {/* Routes */}
      <Routes>
        {/* Login Routes */}
        <Route
          path="/login"
          element={
            <PreventAuthAccess>
              <Login />
            </PreventAuthAccess>
          }
        />
        <Route
          path="/"
          element={
            <PreventAuthAccess>
              <Login />
            </PreventAuthAccess>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Home />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenantDetails"
          element={
            <ProtectedRoute>
              <MainLayout>
                <TenantDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/complaints"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Complaints/>
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/addComplaint"
          element={
            <ProtectedRoute>
              <MainLayout>
                <AddComplaint/>
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/bills"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Bills />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/bills/:id"
          element={
            <ProtectedRoute>
              <MainLayout>
                <BillDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/paymentinfo/:billId"
          element={
            <ProtectedRoute>
              <MainLayout>
                <PaymentInfo/>
              </MainLayout>
            </ProtectedRoute>
          }
        />

         <Route
          path="/bills/:id"
          element={
            <ProtectedRoute>
              <MainLayout>
                <BillDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/MaintenanceBills/:flatid"
          element={
            <ProtectedRoute>
              <MainLayout>
                <MaintenanceBills />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/paymentUpdate/:flatid"
          element={
            <ProtectedRoute>
              <MainLayout>
                <PaymentUpdate />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Settings />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notices"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Notices/>
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Events/>
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/flat"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Flat />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/change-Password"
          element={
            <ProtectedRoute>
              <MainLayout>
                <ChangePassword />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

