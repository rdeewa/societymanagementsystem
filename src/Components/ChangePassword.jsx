import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../BaseURL";
import { toast, ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

const ChangePassword = () => {
  const navigate = useNavigate();

  const flat = JSON.parse(localStorage.getItem("flat"));
  const flat_id = flat?.flat_id;


  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!flat_id) {
      toast.error("Owner not logged in", { position: "top-center" });
      return;
    }

    if (newPass !== confirmPass) {
      toast.error("Confirm password does not match", {
        position: "top-center",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${BaseUrl}/change_password_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flat_id,
          old_password: oldPass,
          new_password: newPass,
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        toast.success("Password updated successfully", {
          position: "top-center",
        });
        setOldPass("");
        setNewPass("");
        setConfirmPass("");
      } else {
        toast.error(data.message || "Password update failed", {
          position: "top-center",
        });
      }
    } catch {
      toast.error("Server error", { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
      <div className="min-vh-100" style={{ background: "#f6f7fb" }}>
        {/* HEADER (same as Profile) */}
        <div
          className="text-white pt-4 pb-5 position-relative"
          style={{
            background: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
          }}
        >
          <div className="position-relative d-flex align-items-center justify-content-center">
            <button
              onClick={() => navigate(-1)}
              className="position-absolute start-0 ms-3"
              style={{
                background: "rgba(255,255,255,0.95)",
                color: "#4e54c8",
                borderRadius: "50%",
                width: "42px",
                height: "42px",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              }}
            >
              <i className="bi bi-arrow-left fs-5"></i>
            </button>

            <div
              style={{
                fontSize: "19px",
                fontWeight: 700,
                letterSpacing: "0.5px",
              }}
            >
              Change Password
            </div>
          </div>

          <small className="opacity-75 d-block text-center mt-2">
            Keep your account secure
          </small>
        </div>

        {/* CONTENT */}
        <div className="container" style={{ marginTop: -40 }}>
          <div
            className="card border-0 shadow rounded-4 p-4 mx-auto"
            style={{ maxWidth: "420px" }}
          >
            <form onSubmit={handleSubmit}>
              {/* Old Password */}
              <div className="mb-3">
                <label className="form-label">Old Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter old password"
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  required
                />
              </div>

              {/* New Password */}
              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  minLength={6}
                  required
                />
                <small className="text-muted">
                  Password must be at least 6 characters
                </small>
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className={`form-control ${confirmPass && confirmPass !== newPass ? "is-invalid" : ""
                    }`}
                  placeholder="Confirm new password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
                {confirmPass && confirmPass !== newPass && (
                  <div className="invalid-feedback">
                    Passwords do not match
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary w-100 rounded-3"
                disabled={
                  loading ||
                  !oldPass ||
                  !newPass ||
                  confirmPass !== newPass
                }
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Updating...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChangePassword;
