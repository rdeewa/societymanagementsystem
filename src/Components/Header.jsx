import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BaseUrl } from "../BaseURL";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/home";

  const owner = JSON.parse(localStorage.getItem("owner") || "{}");
 const societyName = owner?.societyName || "Society";

  const username = owner?.name ? owner.name.split(" ")[0] : "Owner";

  // const [societyName, setSocietyName] = useState("Society");

  // useEffect(() => {
  //   if (!owner.flat_id) return;

  //   const cachedSociety = localStorage.getItem("societyName");

  //   if (cachedSociety) {
  //     setSocietyName(cachedSociety);
  //     return;
  //   }

  //   fetch(`${BaseUrl}/get_flat_details.php?flat_id=${owner.flat_id}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data?.status === "success" && data?.current?.societyName) {
  //         setSocietyName(data.current.societyName);

  //         localStorage.setItem("societyName", data.current.societyName);
  //       }
  //     })
  //     .catch((err) => console.log(err));
  // }, [owner.flat_id]);

  const iconButtonStyle = {
    background: "rgba(255,255,255,0.95)",
    color: "#4e54c8",
    borderRadius: "50%",
    width: "46px",
    height: "46px",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    transition: "all 0.2s ease",
  };

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        color: "#fff",
        paddingTop: "env(safe-area-inset-top)",
        paddingLeft: "18px",
        paddingRight: "18px",
        paddingBottom: "14px",
        borderBottomLeftRadius: "22px",
        borderBottomRightRadius: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* LEFT SIDE */}
        {isHome ? (
          <button onClick={() => navigate("/settings")} style={iconButtonStyle}>
            <i className="bi bi-list fs-3"></i>
          </button>
        ) : (
          <button onClick={() => navigate(-1)} style={iconButtonStyle}>
            <i className="bi bi-arrow-left fs-5"></i>
          </button>
        )}

        {/* CENTER TITLE */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
            width: "70%",
          }}
        >
          <div
            style={{
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {societyName}
          </div>

          {isHome && (
            <div
              style={{
                fontSize: "12px",
                opacity: 0.95,
                marginTop: "2px",
              }}
            >
              Welcome, <strong>{username}</strong>
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        {isHome ? (
          <button
            onClick={() => navigate("/notices")}
            style={iconButtonStyle}
          >
            <div style={{ position: "relative" }}>
              <i className="bi bi-bell fs-5"></i>

              {/* Notification Dot */}
              <span
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  width: "10px",
                  height: "10px",
                  background: "red",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              ></span>
            </div>
          </button>
        ) : (
          <div style={{ width: "46px" }}></div>
        )}
      </div>
    </nav>
  );
};

export default Header;
