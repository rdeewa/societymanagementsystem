import React, { useEffect, useState } from "react";
import { BaseUrl, ImgUrl } from "../BaseURL";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Events from "./Events";

const Home = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  let flatData = null;

  try {
    flatData = JSON.parse(localStorage.getItem("owner"));
  } catch (e) {
    flatData = null;
  }

  const ownerId = Number(flatData?.owner_id);
  const flatId = Number(flatData?.flat_id);

  const owner = JSON.parse(localStorage.getItem("owner"));
  const societyName = owner?.societyName || "Society";
  const societyId = owner?.society_id;
  const username = owner?.name;

  const [flat, setFlat] = useState({});
  const [tenant, setTenant] = useState({});
  const [bills, setBills] = useState([]);
  const [maintenanceBills, setMaintenanceBills] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_events.php?society_id=${societyId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setEvents(data.events || []);
      }
    } catch (error) {
      console.log("Event Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchFlatDetails = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_flat_details.php?flat_id=${flatId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setFlat(data.current || {});
      }
    } catch (error) {
      console.log("Flat Error:", error);
    }
  };

  const fetchTenantDetails = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_tenant_by_flat.php?flat_id=${flatId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setTenant(data.current || {});
      }
    } catch (error) {
      console.log("Tenant Error:", error);
    }
  };

  const fetchMaintenanceBills = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/maintenance_bill_api.php?flat_id=${flatId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setMaintenanceBills(data.bills || []);
      }
    } catch (error) {
      console.log("Maintenance Error:", error);
    }
  };

  const fetchBills = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_bills_by_flat.php?flat_id=${flatId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setBills(data.bills || []);
      }
    } catch (error) {
      console.log("Bills Error:", error);
    }
  };

  const fetchComplaints = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_complaints_by_flat.php?flat_id=${flatId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setComplaints(data.complaints || []);
      }
    } catch (error) {
      console.log("Complaint Error:", error);
    }
  };

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);

      try {
        await Promise.all([
          fetchFlatDetails(),
          fetchTenantDetails(),
          fetchMaintenanceBills(),
          fetchBills(),
          fetchComplaints(),
        ]);
      } catch (error) {
        toast.error("Server not reachable");
      } finally {
        setLoading(false);
      }
    };

    loadAllData();
  }, [flatId]);

  const unpaidBills = maintenanceBills.filter(
    (b) => b.payment_status === "Pending",
  ).length;

  const totalMaintenance = maintenanceBills.reduce(
    (sum, bill) => sum + Number(bill.balance_amount || 0),
    0,
  );

  const openComplaints = complaints.filter(
    (c) => Number(c.complaint_status) !== 3,
  ).length;

  const getComplaintBadge = (status) => {
    switch (Number(status)) {
      case 1:
        return "bg-warning text-dark";

      case 2:
        return "bg-info text-dark";

      case 3:
        return "bg-success";

      default:
        return "bg-secondary";
    }
  };


  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }
  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  const formatTime = (time) => {
  if (!time) return "-";

  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours));
  date.setMinutes(Number(minutes));

  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};
  return (
    <div className="container py-4 pb-5">
      <div className="container py-3">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div
              className="card border-0 shadow-sm rounded-4 h-100"
              role="button"
              onClick={() => navigate("/flat")}
            >
              <div className="card-body d-flex align-items-center justify-content-between p-3">
                <div className="text-start">
                  <div className="fw-bold fs-3 text-dark">Welcome,</div>
                  <span className="fw-small">{username}</span>

                  <div className="text-muted small">
                    Flat No: {flat.block_number}-{flat.flat_number},{" "}
                    {flat.flat_type}
                  </div>
                </div>

                <div
                  className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "60px", height: "60px" }}
                >
                  <i className="bi bi-house-door-fill fs-3 text-primary"></i>
                </div>
              </div>
            </div>
          </div>

          {maintenanceBills.length > 0 && (
            <div className="col-6 col-md-4">
              <div
                className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden"
                role="button"
                onClick={() => navigate(`/MaintenanceBills/${flatId}`)}
              >
                {/* Top Strip */}
                <div className="bg-danger" style={{ height: "4px" }}></div>

                <div className="card-body p-2 px-3">
                  {/* Icon + Amount */}
                  <div className="d-flex justify-content-between align-items-center">
                    <div
                      className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "48px", height: "48px" }}
                    >
                      <i className="bi bi-receipt fs-5 text-danger"></i>
                    </div>

                    <div className="text-end">
                      <div className="fw-bold text-danger fs-6 lh-1">
                        ₹ {totalMaintenance.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Center Text */}
                  <div className="text-center mt-2">
                    <div className="fw-bold text-dark small">Maintenance</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {complaints.length > 0 && (
            <div className="col-6 col-md-4">
              <div
                className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden"
                role="button"
                onClick={() => navigate("/complaints")}
              >
                {/* Top Strip */}
                <div className="bg-warning" style={{ height: "4px" }}></div>

                <div className="card-body p-2 px-3">
                  {/* Icon + Count */}
                  <div className="d-flex justify-content-between align-items-center">
                    <div
                      className="bg-warning bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "48px", height: "48px" }}
                    >
                      <i className="bi bi-exclamation-circle-fill fs-5 text-warning"></i>
                    </div>

                    <div className="text-end">
                      <div className="fw-bold text-warning fs-4 lh-1">
                        {openComplaints}
                      </div>
                    </div>
                  </div>

                  {/* Center Text */}
                  <div className="text-center mt-2">
                    <div className="fw-bold text-dark small">Complaints</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tenant?.name && (
            <div className="col-12 col-md-4">
              <div
                className="card border-0 shadow-sm rounded-4 h-100"
                role="button"
                onClick={() => navigate("/tenantDetails")}
              >
                <div className="card-body d-flex align-items-center gap-3 p-3">
                  <div
                    className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="bi bi-people-fill fs-3 text-success"></i>
                  </div>

                  <div className="text-start overflow-hidden">
                    <div className="fw-bold fs-5 text-dark">Tenant</div>

                    <div className="text-muted small text-truncate">
                      {tenant.name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="d-flex flex-column gap-3">
  {events.map((event) => (
    <div
      key={event.event_id}
      style={{
        display: "flex",
        gap: 12,
        padding: 15,
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #f1f1f1",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        alignItems: "stretch",
      }}
    >
      {/* RED ACCENT BAR */}
      <div
        style={{
          width: 5,
          borderRadius: 10,
          background: "#e53935",
        }}
      />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* TITLE ROW */}
        <div
          className="d-flex justify-content-between align-items-start"
          style={{ gap: 10 }}
        >
          <h6
            style={{
              fontSize: 15,
              fontWeight: 700,
              margin: 0,
              color: "#222",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <i className="fa fa-bullhorn" style={{ color: "#e53935" }} />
            {event.title}
          </h6>
<span
            style={{
              fontSize: 11,
              padding: "3px 8px",
              borderRadius: 20,
              background: "#ffebee",
              color: "#c62828",
              fontWeight: 600,
            }}
          >
            Event
          </span>
         
        </div>

        {/* DESCRIPTION */}
        <div
          style={{
            marginTop: 6,
            fontSize: 13,
            color: "#555",
            lineHeight: "18px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          <i
            className="fa fa-align-left"
            style={{ marginRight: 6, color: "#e53935" }}
          />
          {event.short_description}
        </div>

        {/* FOOTER */}
        <div
          style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 12,
            color: "#777",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <i className="fa fa-clock-o" style={{ color: "#e53935" }} />
       <span>{formatTime(event.event_time)}</span>
          </div>

          {/* optional badge style */}
           <span
            style={{
              fontSize: 11,
              color: "#999",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <i className="fa fa-calendar" />
         {formatDate(event.event_date)}
          </span>
        </div>
      </div>
    </div>
  ))}
</div>
    </div>
  );
};

export default Home;
