import React from "react";
import { FaBoxOpen, FaClipboardList, FaCog, FaExclamationCircle, FaHome, FaKey } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

const menuItems = [
  {
    icon: <FaHome />,
    path: "/home",
    label: "Home",
  },
  {
    icon: <FaExclamationCircle/>,
    path: "/complaints",
    label: "Complaints",
  },
  {
    icon: <FaKey/>,
    path: "/change-Password",
    label: "Password",
  },
  {
    icon: <FaCog />,
    path: "/settings",
    label: "Settings",
  },
];

  return (
    <div
      className="position-fixed w-100 d-flex justify-content-around align-items-center"
      style={{
        bottom: 0,
        height: "calc(env(safe-area-inset-bottom) + 60px)",
        background: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        zIndex: 1000,
        boxShadow: "0 -4px 15px rgba(0,0,0,0.12)",
        paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)",
        backdropFilter: "blur(10px)",
      }}
    >
      {menuItems.map((item, index) => {
        const isActive = location.pathname.startsWith(item.path);

        return (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backgroundColor: isActive
                ? "rgba(255,255,255,0.95)"
                : "rgba(255,255,255,0.18)",
              color: isActive ? "#8e44ad" : "#ffffff",
              fontSize: 20,
              transition: "all 0.2s ease",
              boxShadow: isActive ? "0 4px 10px rgba(0,0,0,0.15)" : "none",
            }}
          >
            {item.icon}
          </div>
        );
      })}
    </div>
  );
};

export default Footer;
