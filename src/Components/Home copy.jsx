import React, { useEffect, useState } from "react";
import { BaseUrl } from "../BaseURL";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Notices from "./Notices";

const Home = () => {
  let flatData = null;

  try {
    flatData = JSON.parse(localStorage.getItem("owner"));
  } catch (e) {
    flatData = null;
  }

  const flatId = flatData?.flat_id;


  const [flat, setFlat] = useState({});
  const [tenant, setTenant] = useState({});
  const [bills, setBills] = useState([]);
  const [maintenanceBills, setMaintenanceBills] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
const hasTenant = tenant && tenant.name;
  useEffect(() => {
    if (!flatId) {
      toast.error("Owner data missing");
      setLoading(false);
      return;
    }

    Promise.all([
      fetch(`${BaseUrl}/get_flat_details.php?flat_id=${flatId}`).then(r => r.json()),
      fetch(`${BaseUrl}/get_tenant_by_flat.php?flat_id=${flatId}`).then(r => r.json()),
      fetch(`${BaseUrl}/maintenance_bill_api.php?flat_id=${flatId}`).then(r => r.json()),
      fetch(`${BaseUrl}/get_bills_by_flat.php?flat_id=${flatId}`).then(r => r.json()),
      fetch(`${BaseUrl}/get_complaints_by_flat.php?flat_id=${flatId}`).then(r => r.json()),
    ])
      .then(([flatRes, tenantRes, maintenanceRes, billRes, compRes]) => {

        if (flatRes.status === "success") setFlat(flatRes.flat);

        if (tenantRes.status === "success") setTenant(tenantRes.current);;

        if (maintenanceRes.status === "success") {
          setMaintenanceBills(maintenanceRes.bills || []);
        }

        if (billRes.status === "success") {
          setBills(billRes.bills || []);
        }

        if (compRes.status === "success") {
          setComplaints(compRes.complaints || []);
        }

      })
      .catch(() => toast.error("Server not reachable"))
      .finally(() => setLoading(false));
  }, [flatId]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  // Count unpaid bills based on paid_amount (like your Bills component)
  const unpaidBills = maintenanceBills.filter(
    b => b.payment_status === "Pending"
  ).length;

  const totalMaintenance = maintenanceBills.reduce(
    (sum, bill) => sum + Number(bill.balance_amount || 0),
    0
  );

  // Count open complaints based on complaint_status (like your Complaints component)
  const openComplaints = complaints.filter(c => Number(c.complaint_status) !== 3).length;

  const getComplaintBadge = (status) => {
    switch (Number(status)) {
      case 1: return "bg-warning text-dark";
      case 2: return "bg-info text-dark";
      case 3: return "bg-success";
      default: return "bg-secondary";
    }
  };
  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="container py-4 pb-5">

      {/* SUMMARY CARDS */}
      <div className="container py-3">
        <div className="row g-3">

          {/* Flat Info */}
          <div className="col-6 col-md-4">
            <div
              className="card h-100 border-0 shadow-sm rounded-4 text-center"
              role="button"
              onClick={() => navigate("/flat")}
            >
              <div className="card-body d-flex flex-column justify-content-center align-items-center py-3">
                <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mb-2"
                  style={{ width: "55px", height: "55px" }}>
                  <i className="bi bi-house-door fs-4 text-primary"></i>
                </div>
                <div className="fw-semibold">Flat Info</div>
              </div>
            </div>
          </div>

          {/* Tenant */}
          <div className="col-6 col-md-4">
         <div
  className={`card h-100 border-0 shadow-sm rounded-4 text-center ${hasTenant ? "cursor-pointer" : ""}`}
  role={hasTenant ? "button" : undefined}
  onClick={hasTenant ? () => navigate("/tenantDetails") : undefined}
>
              <div className="card-body d-flex flex-column justify-content-center align-items-center py-3">
                <div
                  className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mb-2"
                  style={{ width: "55px", height: "55px" }}
                >
                  <i className="bi bi-people fs-4 text-success"></i>
                </div>
                <div className="fw-semibold">Tenant</div>
                <div className="text-muted small mt-1">
                {tenant ? tenant.name : "Vacant"} 
                </div>
              </div>
            </div>
          </div>


          {/* Unpaid Bills */}
          <div className="col-6 col-md-4">
            <div
              className="card h-100 border-0 shadow-sm rounded-4 text-center"
              role="button"
              onClick={() => navigate(`/MaintenanceBills/${flatId}`)}
            >
              <div className="card-body d-flex flex-column justify-content-center align-items-center py-3">
                <div className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mb-2"
                  style={{ width: "55px", height: "55px" }}>
                  <i className="bi bi-receipt fs-4 text-danger"></i>
                </div>
                <div className="fw-semibold">Maintenance</div>
                <div className="fw-bold text-danger mt-1">
                  ₹ {totalMaintenance.toLocaleString()}
                </div>

                {/* <div className="small text-muted">
                  {unpaidBills} Bills Pending
                </div> */}
              </div>
            </div>
          </div>

          {/* Complaints */}
          <div className="col-6 col-md-4">
            <div
              className="card h-100 border-0 shadow-sm rounded-4 text-center"
              role="button"
              onClick={() => navigate("/complaints")}
            >
              <div className="card-body d-flex flex-column justify-content-center align-items-center py-3">
                <div className="bg-warning bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mb-2"
                  style={{ width: "55px", height: "55px" }}>
                  <i className="bi bi-exclamation-circle fs-4 text-warning"></i>
                </div>
                <div className="fw-semibold">Complaints</div>
                <div className="fw-bold text-warning mt-1">
                  {openComplaints}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>



      {/* RECENT BILLS */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0">
              <i className="bi bi-cash-coin me-2 text-success"></i>
               Maintenance Bills
            </h6>

            {/* VIEW ALL BUTTON */}
            <span
              className="badge bg-light text-dark border"
              role="button"
              style={{ fontSize: "14px" }}
              onClick={() => navigate(`/MaintenanceBills/${flatId}`)}
            >
              View All
            </span>
          </div>

          {/* BILL LIST */}
          {/* {bills
            .filter(b => !b.paid_amount)   // Only unpaid bills
            .slice(0, 1)                   // Show only first 2 unpaid
            .map((b) => (
              <div
                key={b.id}
                className="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3 bg-light shadow-sm"
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/paymentUpdate/${flatId}`)}
              >
                <div>
                  <div className="fw-semibold">
                    <i className="bi bi-file-earmark-text text-primary me-1"></i>
                    {b.bill_no}
                  </div>

                  <small className="text-muted d-block">
                    Bill No: <b>{b.bill_no}</b>
                  </small>

                  <small className="text-danger">
                    Due: {formatDate(b.due_date)}
                  </small>
                </div>
                <span
                  className={`badge rounded-pill px-2 py-2 d-block ${b.paid_amount
                    ? "bg-success-subtle text-success"
                    : "bg-danger-subtle text-danger"
                    }`}
                >
                  <i
                    className={`bi me-1 ${b.paid_amount
                      ? "bi-check-circle"
                      : "bi-exclamation-circle"
                      }`}
                  ></i>
                  {b.paid_amount ? "Paid" : "Unpaid"}
                </span>
              </div>
            ))} */}
          {maintenanceBills
            .filter(b => b.payment_status === "Pending")
            .slice(0, 1)
            .map((b) => (
              <div
                key={b.id}
                className="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3 bg-light shadow-sm"
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/paymentUpdate/${flatId}`)}
              >
                <div>
                  <div className="fw-semibold">
                    <i className="bi bi-file-earmark-text text-primary me-1"></i>
                    {b.bill_no}
                  </div>

                  <small className="text-muted d-block">
                    Bill No: <b>{b.bill_no}</b>
                  </small>

                  <small className="text-danger">
                    Month: {b.bill_month}/{b.bill_year}
                  </small>
                </div>

                <span className="badge rounded-pill px-2 py-2 bg-danger-subtle text-danger">
                  <i className="bi bi-exclamation-circle me-1"></i>
                  Unpaid
                </span>
              </div>
            ))}

          {/* EMPTY STATE */}
          {maintenanceBills.filter(b => !b.paid_amount).length === 0 && (
            <div className="text-center text-muted py-3">
              <i className="bi bi-receipt fs-4 d-block mb-1"></i>
              No bills available
            </div>
          )}
        </div>
      </div>


      {/* RECENT COMPLAINTS */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0">
              <i className="bi bi-bell-fill me-2 text-warning"></i>

              Complaints
            </h6>
            <span className="badge bg-light text-dark border" style={{ fontSize: "14px" }} onClick={() => navigate("/complaints")}>
              View All
            </span>
          </div>

          {complaints.slice(0, 2).map((c) => (
            <div
              key={c.id}
              className="card shadow-sm mb-3 border-0"
              style={{ borderRadius: "12px" }}
            >
              <div className="card-body py-3">

                {/* Title + Status */}
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 className="fw-semibold mb-0">
                    {c.complaint_title}
                  </h6>

                  <span
                    className={`badge rounded-pill ${getComplaintBadge(
                      c.complaint_status
                    )}`}
                  >
                    {Number(c.complaint_status) === 3
                      ? "Closed"
                      : Number(c.complaint_status) === 2
                        ? "In Progress"
                        : "Pending"}
                  </span>
                </div>

                {/* Description */}
                <p className="small text-muted mb-0 text-truncate">
                  {c.complaint_details}
                </p>

                {/* Complaint No */}
                <div className="small text-secondary">
                  #{c.complaint_no}
                </div>

              </div>
            </div>
          ))}

          {complaints.length === 0 && (
            <div className="text-center text-muted">No complaints</div>
          )}

        </div>
      </div>

      <Notices/>    
    </div>
  );
};

export default Home;
