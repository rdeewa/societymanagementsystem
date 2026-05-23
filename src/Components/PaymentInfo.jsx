import React, { useEffect, useState } from "react";
import { BaseUrl } from "../BaseURL";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const PaymentInfo = () => {
  const { billId } = useParams();
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!billId) return;
    const fetchPaymentInfo = async () => {
      try {
        const res = await fetch(`${BaseUrl}/get_payment_info.php?bill_id=${billId}`);
        const data = await res.json();
        if (data.success && data.data?.length > 0) {
          setBill(data.data[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentInfo();
  }, [billId]);

  const statusBadge = (status) => {
    const map = {
      PAID: "success",
      PARTIAL: "warning",
      UNPAID: "danger",
    };
    return map[status] || "secondary";
  };

   const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading payment info...</p>
      </div>
    );

  if (!bill)
    return (
      <div className="container py-3 text-center text-muted">
        No payment info found
      </div>
    );

  return (
    <div className="container-fluid mt-3 pb-5">

      {/* BILL SUMMARY CARD */}
      <div className="card shadow-sm mb-3 rounded-4 p-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <h5 className="fw-bold mb-1">
              <i className="bi bi-receipt text-primary me-2"></i>
              {bill.bill_title}
            </h5>
            <small className="text-muted">
              Bill No: <b>{bill.bill_no}</b> | Month: <b>{bill.month}</b>
            </small>
          </div>
          <span className={`badge bg-${statusBadge(bill.status)} fs-6`}>
            {bill.status}
          </span>
        </div>

        {/* Amount Summary */}
        <div className="d-flex justify-content-between text-center mt-3">
          <div className="flex-fill border-end px-2">
            <div className="text-muted small">Bill Amount</div>
            <div className="fw-bold fs-5">₹{bill.bill_amount}</div>
          </div>
          <div className="flex-fill border-end px-2">
            <div className="text-muted small">Paid</div>
            <div className="fw-bold fs-5 text-success">₹{bill.total_paid}</div>
          </div>
        </div>

        {/* Dates */}
        <div className="d-flex justify-content-between mt-3 text-muted small">
          <div>
            <i className="bi bi-calendar-check me-1"></i>
            {formatDate(bill.bill_date)}
          </div>
          <div>
            <i className="bi bi-clock-history me-1"></i>
            {formatDate(bill.due_date)}
          </div>
        </div>
      </div>

      {/* PAYMENTS LIST */}
      {bill.payments?.length === 0 ? (
        <div className="text-center text-muted py-5">
          <i className="bi bi-info-circle fs-1 mb-2 d-block"></i>
          <span className="fs-5">No payments made yet</span>
        </div>
      ) : (
        bill.payments.map((p, i) => (
          <div key={i} className="card shadow-sm mb-2 rounded-4 p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0 text-primary">₹{p.amount}</h6>
              <span
                className={`badge rounded-pill ${
                  p.payment_status === "Success"
                    ? "bg-success"
                    : p.payment_status === "Pending"
                    ? "bg-warning text-dark"
                    : "bg-danger"
                }`}
              >
                {p.payment_status}
              </span>
            </div>
            <small className="text-muted d-block mb-2">
              <i className="bi bi-calendar-check me-1"></i>
              {formatDate(p.paid_date)}
            </small>
            <ul className="list-unstyled mb-0 small text-muted">
              <li>
                <i className="bi bi-credit-card me-2"></i>
                <strong>Mode:</strong> {p.payment_mode || "-"}
              </li>
              <li>
                <i className="bi bi-hash me-2"></i>
                <strong>Transaction ID:</strong> {p.transaction_id || "-"}
              </li>
              <li>
                <i className="bi bi-hash me-2"></i>
                <strong>Paid Date:</strong> {p.paid_date || "-"}
              </li>
              {p.bank_ref_no && (
                <li>
                  <i className="bi bi-bank me-2"></i>
                  <strong>Bank Ref:</strong> {p.bank_ref_no}
                </li>
              )}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default PaymentInfo;