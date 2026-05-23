import React, { useEffect, useState } from "react";
import { BaseUrl, ImgUrl } from "../BaseURL";

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const owner = JSON.parse(localStorage.getItem("owner") || "{}");
  const societyId = owner?.society_id;

  useEffect(() => {
    if (!societyId) return;

    fetch(`${BaseUrl}/notices.php?society_id=${societyId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setNotices(data.notices || []);
        } else {
          setNotices([]);
        }
      })
      .catch(() => setNotices([]))
      .finally(() => setLoading(false));
  }, [societyId]);

  const getTypeColor = (type) => {
    switch (type) {
      case "urgent":
        return {
          bg: "#ffe5e5",
          text: "#d90429",
          icon: "bi-exclamation-triangle-fill",
        };
      case "maintenance":
        return {
          bg: "#fff4db",
          text: "#ff9800",
          icon: "bi-tools",
        };
      default:
        return {
          bg: "#e8f1ff",
          text: "#0d6efd",
          icon: "bi-megaphone-fill",
        };
    }
  };

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div style={{ background: "#f6f7fb", minHeight: "100vh" }}>
      {/* HEADER */}
      <div
        style={{
          background: "#fff",
          padding: "14px 16px",
          borderBottom: "1px solid #eee",
        }}
      >
        <h6 className="mb-0 fw-bold">Society Notices</h6>
        <small className="text-muted">Latest updates & announcements</small>
      </div>

      {/* EMPTY */}
      {notices.length === 0 && (
        <div className="text-center mt-5">
          <i className="bi bi-bell-slash fs-1 text-muted"></i>
          <p className="text-muted mt-2">No notices available</p>
        </div>
      )}

      {/* LIST */}
      <div className="d-flex flex-column">
        {notices.map((n) => {
          const style = getTypeColor(n.notice_type);

          return (
            <div
              key={n.id}
              style={{
                display: "flex",
                gap: 10,
                padding: 12,
                borderBottom: "1px solid #eee",
                background: "#fff",
              }}
            >
              {/* LEFT IMAGE */}
              <div style={{ flexShrink: 0 }}>
                {n.file ? (
                  <img
                    src={`${ImgUrl}/${n.file}`}
                    alt="notice"
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 10,
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 10,
                      background: style.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className={`bi ${style.icon}`}
                      style={{ color: style.text, fontSize: 20 }}
                    />
                  </div>
                )}
              </div>

              {/* RIGHT CONTENT */}
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* TITLE + DATE */}
                <div className="d-flex justify-content-between gap-2">
                  <h6
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      marginBottom: 2,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {n.title}
                  </h6>

                  <small style={{ fontSize: 10, color: "#888" }}>
                    {new Date(n.created_at).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </small>
                </div>

                {/* DESCRIPTION (short preview) */}
                <div
                  style={{
                    fontSize: 12,
                    color: "#666",
                    lineHeight: "16px",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: n.description,
                  }}
                />

                {/* TYPE BADGE */}
                <div style={{ marginTop: 6 }}>
                  <span
                    style={{
                      fontSize: 10,
                      padding: "2px 8px",
                      borderRadius: 20,
                      background: style.bg,
                      color: style.text,
                      fontWeight: 600,
                      textTransform: "capitalize",
                    }}
                  >
                    {n.notice_type}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notices;