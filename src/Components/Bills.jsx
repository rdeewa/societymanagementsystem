import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../BaseURL";

const Bills = () => {
  const navigate = useNavigate();
  const owner = JSON.parse(localStorage.getItem("flat"));
  const flat_id = owner?.flat_id;

  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All"); 



  useEffect(() => {
    if (!flat_id) return;

    const fetchBills = async () => {
      try {
        const res = await fetch(
          `${BaseUrl}/get_bills_by_flat.php?flat_id=${flat_id}`
        );

        const text = await res.text(); 

        if (!text) throw new Error("Empty response from server");

        const data = JSON.parse(text);

        if (data.status === "success") {
          setBills(data.bills || []);
        } else {
          console.error("API Error:", data.message);
          setBills([]);
        }

      } catch (err) {
        console.error("Fetch Error:", err);
        setBills([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, [flat_id]);


  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatus = (bill) =>
    bill.status === "Paid" ? (
      <span className="badge bg-success">Paid</span>
    ) : (
      <span className="badge bg-danger">Unpaid</span>
    );

  const filteredBills = bills.filter((bill) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      bill.bill_title.toLowerCase().includes(term) ||
      bill.bill_no.toLowerCase().includes(term) ||
      (bill.vendor_name?.toLowerCase() || "").includes(term) ||
      (bill.month?.toLowerCase() || "").includes(term) ||
      (bill.amount?.toString().includes(term)) ||
      (bill.total_due?.toString().includes(term));

    const matchesStatus =
      filterStatus === "All" ? true : bill.status === filterStatus;

    return matchesSearch && matchesStatus;
  });



  return (
    <div className="container-fluid mt-3 pb-5">

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center">
         <div className="d-flex align-items-center mb-1">
          <i className="bi bi-receipt fs-3 text-primary me-2"></i>
          <div>
            <h5 className="fw-bold mb-0">My Bills</h5>
          </div>
        </div>
          <button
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
                    ? "Unpaid"
                    : "All"
              )
            }
          >
            <i className="bi bi-funnel"></i>
            {filterStatus}
          </button>
        </div>

        {/* Search */}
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



      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary"></div>
        </div>
      )}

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
                {bill.bill_title}
              </h6>
              {getStatus(bill)}
            </div>

            <div className="text-muted small">
              Bill No: <b>{bill.bill_no}</b>
            </div>

            <hr className="my-2" />

            <div className="row align-items-center small g-2">
              <div className="col-6">
                <div className="text-muted">Due Date</div>
                <div className="fw-semibold text-danger">
                  {formatDate(bill.due_date)}
                </div>
                {/* <div className="fw-semibold text-danger">
  ₹{bill.total_due} 
</div> */}

              </div>

              <div className="col-6 text-end">
                <button
                  className="btn btn-sm fw-bold text-white w-75"
                  style={{ backgroundColor: "#F37731" }}
                  onClick={() => navigate(`/bills/${bill.id}`)}
                >
                  View Details
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}

    </div>
  );
};

export default Bills;
