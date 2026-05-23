import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { BaseUrl } from "../BaseURL";

const OwnerLogin = () => {
  const navigate = useNavigate();

  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!mobile || !password) {
      setMessage("Please enter mobile number and password");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${BaseUrl}/owner_login.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: mobile.trim(),
          password: password.trim(),
        }),
      });

      const text = await res.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error("JSON Parse Error:", err);
        setMessage("Invalid server response");
        return;
      }

      if (data.status === "success") {

        localStorage.setItem(
          "owner_id",
          data.owner.owner_id
        );

        localStorage.setItem(
          "owner",
          JSON.stringify(data.owner)
        );

        navigate("/home", { replace: true });

      } else {
        setMessage(data.message || "Login failed");
      }

    } catch (err) {
      console.error(err);
      setMessage("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 px-3">
      <div className="w-100" style={{ maxWidth: "380px" }}>
        <div className="card border-0 rounded-4 shadow-lg">
          <div className="card-body p-4 p-md-5">

            <h6 className="text-center fw-bold mb-1 text-primary">
              Welcome
            </h6>

            <h3 className="text-center fw-bold mb-4 text-primary">
              Vasant Apartment
            </h3>

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  className="form-control form-control-lg rounded-3"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Enter mobile number"
                  maxLength={10}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control form-control-lg rounded-3"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </div>

              {message && (
                <div className="alert alert-danger text-center rounded-3 py-2">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 rounded-3 fw-bold"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerLogin;