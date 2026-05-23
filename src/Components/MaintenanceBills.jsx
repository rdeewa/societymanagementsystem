import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BaseUrl, FileUrl } from "../BaseURL";
import { Browser } from "@capacitor/browser";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const MaintenanceBills = () => {
  const { flatid } = useParams();

  const [bills, setBills] = useState([]);
  const [totalOutstanding, setTotalOutstanding] = useState(0);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    if (!flatid) return;

    fetch(`${BaseUrl}/maintenance_bill_api.php?flat_id=${flatid}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setBills(Array.isArray(data.bills) ? data.bills : Object.values(data.bills || []));
          setTotalOutstanding(data.totalOutstanding || 0);
        } else {
          setBills([]);
          setTotalOutstanding(0);
        }
      })
      .finally(() => setLoading(false));
  }, [flatid]);

  const filteredBills = bills.filter((bill) => {

    const term = searchTerm.toLowerCase();

    const matchesSearch =
      bill.bill_no?.toLowerCase().includes(term) ||
      months[bill.bill_month - 1]?.toLowerCase().includes(term) ||
      bill.bill_year?.toString().includes(term) ||
      bill.total_amount?.toString().includes(term);

    const matchesStatus =
      filterStatus === "All"
        ? true
        : filterStatus === "Paid"
        ? bill.payment_status === "Paid"
        : bill.payment_status !== "Paid";

    return matchesSearch && matchesStatus;
  });

  const getStatus = (bill) =>
    bill.payment_status === "Paid" ? (
      <span className="badge bg-success">Paid</span>
    ) : (
      <span className="badge bg-danger">Pending</span>
    );

  return (
    <div className="container-fluid mt-3 pb-5">

      {/* HEADER */}
      <div className="mb-3">

        <div className="d-flex justify-content-between align-items-center">

          <div className="d-flex align-items-center mb-1">
            <i className="bi bi-receipt fs-3 text-primary me-2"></i>
            <div>
              <h5 className="fw-bold mb-0">Maintenance Bills</h5>
              <small className="text-muted">
                Outstanding: ₹ {parseFloat(totalOutstanding).toLocaleString()}
              </small>
            </div>
          </div>

          {/* <button
            className="btn btn-light btn-sm rounded-pill px-3 d-flex align-items-center gap-2 mb-2"
            style={{
              fontSize: "1rem",
              border: "1px solid #e5e5e5"
            }}
            onClick={() =>
              setFilterStatus(
                filterStatus === "All"
                  ? "Paid"
                  : filterStatus === "Paid"
                  ? "Pending"
                  : "All"
              )
            }
          >
            <i className="bi bi-funnel"></i>
            {filterStatus}
          </button> */}

        </div>

        {/* SEARCH */}
        <div className="position-relative">

          <i
            className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
            style={{ fontSize: "0.9rem" }}
          ></i>

          <input
            type="text"
            className="form-control rounded-pill ps-5"
            placeholder="Search bills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              height: "38px",
              fontSize: "0.9rem",
              border: "2px solid #eee"
            }}
          />

          {searchTerm && (
            <i
              className="bi bi-x-circle-fill position-absolute top-50 end-0 translate-middle-y me-3 text-muted"
              style={{ cursor: "pointer", fontSize: "0.9rem" }}
              onClick={() => setSearchTerm("")}
            ></i>
          )}

        </div>
      </div>


      {/* LOADING */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary"></div>
        </div>
      )}

      {/* NO DATA */}
      {filteredBills.length === 0 && !loading && (
        <div className="text-center text-muted my-4">
          No bills found
        </div>
      )}


      {/* BILL CARDS */}
      {filteredBills.map(bill => (
        <div key={bill.id} className="card shadow-sm mb-2">

          <div className="card-body">

            <div className="d-flex justify-content-between align-items-center mb-1">

              <h6 className="fw-bold mb-0">
                <i className="bi bi-file-earmark-text text-primary me-2"></i>
                {bill.bill_no}
              </h6>

              {getStatus(bill)}

            </div>

            <div className="text-muted small">
              {months[bill.bill_month - 1]} {bill.bill_year}
            </div>

            <hr className="my-2" />

            <div className="row align-items-center small g-2">

              <div className="col-6">
                <div className="text-muted">Amount</div>
                <div className="fw-semibold text-danger">
                  ₹{parseFloat(bill.total_amount).toLocaleString()}
                </div>
              </div>

              <div className="col-6 text-end">

                {/* <button
                  className="btn btn-sm fw-bold text-white w-75"
                  style={{ backgroundColor: "#F37731" }}
                  onClick={() => window.open(`${FileUrl}/bill_pdf.php?bill_id=${bill.id}`, "_self")}
                >
                  View PDF
                </button> */}
                <button
                className="btn btn-sm fw-bold text-white w-75"
                style={{ backgroundColor: "#F37731" }}
                onClick={async () => {
                  await Browser.open({
                    url: `${FileUrl}/bill_pdf.php?bill_id=${bill.id}`,
                  });
                }}
              >
                View PDF
              </button>

              </div>

            </div>

          </div>
                <div className="text-center mt-3">
        <Link
          to={`/paymentUpdate/${flatid}`}
          className="btn btn-success rounded-pill px-4"
        >
          Update Payment
        </Link>
      </div>
        </div>
      ))}


      {/* PAYMENT BUTTON */}


    </div>
  );
};

export default MaintenanceBills;