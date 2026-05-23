import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Settings = () => {
  const navigate = useNavigate();

  // Get owner from localStorage
  const owner = JSON.parse(localStorage.getItem("flat") || "{}");
  const username = owner.owner_name || "Owner";
  const firstName = username.split(" ")[0];

  /* LOGOUT CONFIRMATION (SINGLE TOAST ONLY) */
  const handleLogout = () => {
    const toastId = "logout-confirm";

    // Prevent multiple toasts
    if (toast.isActive(toastId)) return;

    toast.info(
      ({ closeToast }) => (
        <div
          style={{ minWidth: "260px", padding: "6px 4px", textAlign: "center" }}
        >
          <div className="fw-semibold mb-3" style={{ fontSize: "15px" }}>
            Are you sure you want to logout?
          </div>

          <div className="d-flex justify-content-center gap-2">
            <button
              className="btn btn-sm btn-danger"
              style={{ minWidth: "80px" }}
              onClick={() => {
                toast.dismiss(toastId);
                localStorage.clear();
                navigate("/", { replace: true });
              }}
            >
              Yes
            </button>

            <button
              className="btn btn-sm btn-secondary"
              style={{ minWidth: "80px" }}
              onClick={() => toast.dismiss(toastId)}
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        toastId,
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        closeButton: false,
        position: "top-center",
      },
    );
  };

  return (
    <div className="container mt-4">
      {/* Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        newestOnTop
        closeOnClick
        draggable
        pauseOnHover
        theme="colored"
      />

      {/* Header */}
      {/* <div className="text-center mb-4">
        <div
          className="mx-auto mb-2 d-flex align-items-center justify-content-center rounded-circle shadow"
          style={{
            width: "80px",
            height: "80px",
            background: "#dbeaf3",
            fontSize: "32px",
            fontWeight: 700,
            color: "#000487",
          }}
        >
          {username
            ? `${username.charAt(0)}${username.split(" ")[1]?.charAt(0) || ""}`.toUpperCase()
            : ""}
        </div>
        <h5 className="fw-bold">{username}</h5>
        <p className="text-muted">Welcome, {firstName}</p>
      </div> */}

      <div
        className="d-flex align-items-center p-3 mb-2 border rounded shadow-sm"
        style={{ cursor: "pointer", background: "#fff" }}
        onClick={() => navigate("/notices")}
      >
        <i className="bi bi-megaphone-fill me-3 fs-4 text-danger"></i>

        <span className="flex-grow-1 fw-semibold">Notices</span>

        <i className="bi bi-chevron-right text-muted"></i>
      </div>

      <div
        className="d-flex align-items-center p-3 mb-2 border rounded shadow-sm"
        style={{ cursor: "pointer", background: "#fff" }}
        onClick={() => navigate("/events")}
      >
        <i className="bi bi-calendar-event-fill me-3 fs-4 text-danger"></i>

        <span className="flex-grow-1 fw-semibold">Festival Events</span>

        <i className="bi bi-chevron-right text-muted"></i>
      </div>

      <div
        className="d-flex align-items-center p-3 mb-2 border rounded shadow-sm"
        style={{ cursor: "pointer", background: "#fff" }}
        onClick={() => navigate("/change-Password")}
      >
        <i className="bi bi-lock-fill me-3 fs-4 text-danger"></i>
        <span className="flex-grow-1 fw-semibold">Change Password</span>
        <i className="bi bi-chevron-right text-muted"></i>
      </div>

      {/* Logout */}
      <div
        className="d-flex align-items-center p-3 border rounded shadow-sm"
        style={{ cursor: "pointer", background: "#fff" }}
        onClick={handleLogout}
      >
        <i className="bi bi-box-arrow-right me-3 fs-4 text-danger"></i>
        <span className="flex-grow-1 fw-semibold text-danger">Log Out</span>
        <i className="bi bi-chevron-right text-muted"></i>
      </div>
    </div>
  );
};

export default Settings;
