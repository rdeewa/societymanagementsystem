import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BaseUrl } from "../BaseURL";

const PaymentUpdate = () => {
  const { flatid } = useParams();

  const [bills, setBills] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [totalOutstanding, setTotalOutstanding] = useState(0);
  const [loading, setLoading] = useState(true);

  const [selectedPayment, setSelectedPayment] = useState(null);

  const [formData, setFormData] = useState({
    payment_mode: "",
    payment_date: new Date().toISOString().split("T")[0],
    amount: "",
    cheque_no: "",
    bank_name: "",
    cheque_date: ""
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        `${BaseUrl}/payment_update_api.php?flat_id=${flatid}`
      );

      const data = await res.json();

      if (data.status === "success") {
        setBills(data.bills || []);
        setPaymentHistory(data.payments || []);
        setTotalOutstanding(parseFloat(data.totalOutstanding || 0));
      }

    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (flatid) fetchData();
  }, [flatid]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.payment_mode || !formData.amount) {
      setErrorMsg("Please fill required fields");
      return;
    }

    try {
      const res = await fetch(`${BaseUrl}/payment_update_api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          flat_id: flatid,
          ...formData
        })
      });

      const data = await res.json();

      if (data.status === "success") {

        setSuccessMsg("Payment added successfully");

        fetchData();

        setFormData({
          payment_mode: "",
          payment_date: new Date().toISOString().split("T")[0],
          amount: "",
          cheque_no: "",
          bank_name: "",
          cheque_date: ""
        });

      } else {
        setErrorMsg(data.message);
      }

    } catch (err) {
      console.error(err);
      setErrorMsg("Error submitting payment");
    }
  };

  const confirmCheque = async (payment_id) => {

    try {
      const res = await fetch(`${BaseUrl}/payment_update_api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          flat_id: flatid,
          confirm_payment_id: payment_id
        })
      });

      const data = await res.json();

      if (data.status === "success") {
        fetchData();
        setSelectedPayment(null);
      }

    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );

  return (
    <div className="container mt-3 pb-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">

        <div className="d-flex align-items-center">
          <i className="bi bi-wallet2 text-primary fs-3 me-2"></i>
          <div>
            <h5 className="fw-bold mb-0">Payment Update</h5>
            <small className="text-muted">
              Outstanding ₹ {totalOutstanding.toLocaleString()}
            </small>
          </div>
        </div>

      </div>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {/* PAYMENT FORM */}

      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              <div className="col-md-3">
                <label className="form-label">Payment Mode</label>

                <select
                  name="payment_mode"
                  className="form-select"
                  value={formData.payment_mode}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">Payment Date</label>

                <input
                  type="date"
                  name="payment_date"
                  className="form-control"
                  value={formData.payment_date}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Amount</label>

                <input
                  type="number"
                  name="amount"
                  className="form-control"
                  value={formData.amount}
                  onChange={handleChange}
                />
              </div>

              {formData.payment_mode === "Cheque" && (
                <>
                  <div className="col-md-2">
                    <label className="form-label">Cheque No</label>
                    <input
                      type="text"
                      name="cheque_no"
                      className="form-control"
                      value={formData.cheque_no}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label">Bank</label>
                    <input
                      type="text"
                      name="bank_name"
                      className="form-control"
                      value={formData.bank_name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label">Cheque Date</label>
                    <input
                      type="date"
                      name="cheque_date"
                      className="form-control"
                      value={formData.cheque_date}
                      onChange={handleChange}
                    />
                  </div>
                </>
              )}

            </div>

            <div className="text-end mt-3">
              <button className="btn btn-success">
                Submit Payment
              </button>
            </div>

          </form>

        </div>
      </div>


      {/* PAYMENT HISTORY */}

      <h6 className="fw-bold mb-3">Payment History</h6>

      {paymentHistory.length === 0 && (
        <div className="text-center text-muted">
          No payments found
        </div>
      )}

      {paymentHistory.map((p) => (

        <div
          key={p.payment_id}
          className="card shadow-sm mb-2"
          onClick={() => setSelectedPayment(p)}
          style={{ cursor: "pointer" }}
        >

          <div className="card-body">

            <div className="d-flex justify-content-between">

              <div>

                <div className="fw-bold">
                  ₹ {parseFloat(p.amount).toLocaleString()}
                </div>

                <small className="text-muted">
                  {new Date(p.payment_date).toLocaleDateString()}
                </small>

              </div>

              <div>

                {p.status === "Confirmed" ? (
                  <span className="badge bg-success">
                    Confirmed
                  </span>
                ) : (
                  <span className="badge bg-warning text-dark">
                    Pending
                  </span>
                )}

              </div>

            </div>

            <div className="text-muted small mt-2">
              Mode: {p.payment_mode}
            </div>

          </div>

        </div>

      ))}



      {/* MODAL */}

     {selectedPayment && (
  <div
    className="modal fade show"
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "rgba(0,0,0,0.5)",
      position: "fixed",
      inset: 0,
      zIndex: 1050
    }}
  >
    <div className="modal-dialog modal-dialog-centered modal-md">
      <div className="modal-content border-0 shadow-lg rounded-4">

        {/* Header */}
        <div
          className="modal-header text-white"
          style={{
            background: "linear-gradient(135deg,#4e73df,#224abe)",
            borderTopLeftRadius: "12px",
            borderTopRightRadius: "12px"
          }}
        >
          <h5 className="modal-title fw-semibold">
            <i className="bi bi-receipt me-2"></i>
            Payment Details
          </h5>

          <button
            className="btn-close btn-close-white"
            onClick={() => setSelectedPayment(null)}
          ></button>
        </div>

        {/* Body */}
        <div className="modal-body p-4">

          <div className="row g-3">

            <div className="col-6">
              <small className="text-muted">Amount</small>
              <div className="fw-bold fs-5 text-success">
                ₹ {parseFloat(selectedPayment.amount).toLocaleString()}
              </div>
            </div>

            <div className="col-6 text-end">
              <small className="text-muted">Status</small>
              <div>
                <span
                  className={`badge px-3 py-2 ${
                    selectedPayment.status === "Paid"
                      ? "bg-success"
                      : "bg-warning text-dark"
                  }`}
                >
                  {selectedPayment.status}
                </span>
              </div>
            </div>

            <div className="col-6">
              <small className="text-muted">Payment Mode</small>
              <div className="fw-semibold">
                <i className="bi bi-wallet2 me-1"></i>
                {selectedPayment.payment_mode}
              </div>
            </div>

            <div className="col-6">
              <small className="text-muted">Payment Date</small>
              <div>
                <i className="bi bi-calendar-event me-1"></i>
                {formatDate(selectedPayment.payment_date)}
              </div>
            </div>

            {/* Cheque Details */}
            {selectedPayment.payment_mode === "Cheque" && (
              <>
                <div className="col-6">
                  <small className="text-muted">Cheque No</small>
                  <div>{selectedPayment.cheque_no}</div>
                </div>

                <div className="col-6">
                  <small className="text-muted">Bank Name</small>
                  <div>{selectedPayment.bank_name}</div>
                </div>

                <div className="col-12">
                  <small className="text-muted">Cheque Date</small>
                  <div>
                    <i className="bi bi-calendar-check me-1"></i>
                    {formatDate(selectedPayment.cheque_date)}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer bg-light rounded-bottom-4">

          {selectedPayment.payment_mode === "Cheque" &&
            selectedPayment.status === "Pending" && (
              <button
                className="btn btn-success px-4"
                onClick={() => confirmCheque(selectedPayment.payment_id)}
              >
                <i className="bi bi-check-circle me-1"></i>
                Confirm Cheque
              </button>
            )}

          <button
            className="btn btn-outline-secondary px-4"
            onClick={() => setSelectedPayment(null)}
          >
            Close
          </button>

        </div>

      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default PaymentUpdate;