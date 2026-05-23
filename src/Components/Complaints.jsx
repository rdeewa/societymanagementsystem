import React, { useEffect, useState } from "react";
import { BaseUrl, FileUrl } from "../BaseURL";
import { useNavigate } from "react-router-dom";

const Complaints = () => {
  const owner = JSON.parse(localStorage.getItem("owner"));
  const flat_id = owner?.flat_id;
const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ===== MODAL STATES ===== */
  const [showModal, setShowModal] = useState(false);
  const [modalFile, setModalFile] = useState("");
  const [modalType, setModalType] = useState("");

  useEffect(() => {
    if (!flat_id) return;

    fetch(`${BaseUrl}/get_complaints_by_flat.php?flat_id=${flat_id}`)
      .then(res => res.json())
      .then(data => setComplaints(data.complaints || []))
      .finally(() => setLoading(false));
  }, [flat_id]);

  /* ---------- HELPERS ---------- */

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status) => {
    switch (Number(status)) {
      case 1:
        return <span className="badge bg-warning text-dark">Pending</span>;
      case 2:
        return <span className="badge bg-info text-dark">In Progress</span>;
      case 3:
        return <span className="badge bg-success">Closed</span>;
      default:
        return <span className="badge bg-secondary">Unknown</span>;
    }
  };

  const getFileType = (file) => {
    const ext = file.split(".").pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
    if (ext === "pdf") return "pdf";
    if (["doc", "docx"].includes(ext)) return "doc";
    if (["xls", "xlsx"].includes(ext)) return "excel";
    if (["ppt", "pptx"].includes(ext)) return "ppt";
    return "file";
  };

  return (
    <div className="container-fluid mt-3 pb-5">

      {/* HEADER */}
      <div className="card shadow-sm mb-3">
  <div className="card-body">
    
    <div className="d-flex justify-content-between align-items-center">
      
      <div className="d-flex align-items-center">
        <i className="bi bi-exclamation-circle text-warning fs-4 me-2"></i>
        <div>
          <div className="fw-semibold">My Complaints</div>
          <small className="text-muted">View or create complaint</small>
        </div>
      </div>

      <button 
  className="btn btn-sm btn-primary"
  onClick={() => navigate("/addComplaint")}
>
  + Add
</button>

    </div>

  </div>
</div>

      {/* LOADING */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-warning"></div>
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && complaints.length === 0 && (
        <div className="text-center text-muted my-4">
          No complaints found
        </div>
      )}

      {/* COMPLAINT CARDS */}
      {complaints.map((c) => (
        <div key={c.id} className="card shadow-sm mb-3">
          <div className="card-body">

            {/* TITLE + STATUS */}
            <div className="d-flex justify-content-between align-items-center mb-1">
              <h6 className="fw-bold mb-0">
                <i className="bi bi-file-earmark-text text-warning me-2"></i>
                {c.complaint_title}
              </h6>
              {getStatusBadge(c.complaint_status)}
            </div>

            {/* META INFO */}
            <div className="small fs-6 mb-2 text-muted">
              <i className="bi bi-tag me-1"></i>
              {c.complaint_name}
              <span className="mx-2">|</span>
              <i className="bi bi-hash me-1"></i>
              {c.complaint_no}
            </div>

            <hr className="my-2" />

            {/* KEY DETAILS */}
            <div className="row small g-2 mb-2">
              <div className="col-md-4">
                <div className="fw-bold">Raised On</div>
                <div className="fw-semibold">
                  <i className="bi bi-calendar-event me-1"></i>
                  {formatDate(c.complaint_date)}
                </div>
              </div>

              <div className="col-md-4">
                <div className="fw-bold">Tentative Time</div>
                <div className="fw-semibold text-secondary">
                  <i className="bi bi-clock me-1"></i>
                  {c.tentative_time || "Not Assigned"}
                </div>
              </div>

              <div className="col-md-4">
                <div className="fw-bold">Completed On</div>
                <div className="fw-semibold text-success">
                  <i className="bi bi-check-circle me-1"></i>
                  {formatDate(c.completed_date)}
                </div>
              </div>
            </div>

            {/* ASSIGNED PERSON */}
            <div className="small mb-2">
              <i className="bi bi-person-workspace text-muted me-1"></i>
              <span className="fw-bold">Assigned To:</span>{" "}
              <span className="fw-semibold">
                {c.task_assigned || "Not Assigned"}
              </span>
            </div>

            {/* DESCRIPTION */}
            <div className="p-2 rounded-3 bg-light small mb-2">
              <div className="fw-bold mb-1">
                <i className="bi bi-chat-left-text me-1"></i>
                Complaint Details
              </div>
              <div className="fw-semibold">
                {c.complaint_details}
              </div>
            </div>

            {/* ATTACHMENT (PREVIEW ENABLED) */}
            {c.attachment && (
              <div
                className="small mb-2 text-primary fw-semibold"
                role="button"
                onClick={() => {
                  const type = getFileType(c.attachment);
                  setModalFile(`${FileUrl}/uploads/complaints/${c.attachment}`);
                  setModalType(type);
                  setShowModal(true);
                }}
              >
                <i className="bi bi-paperclip me-1"></i>
                View Attachment
              </div>
            )}

            {/* FOOTER */}
            <div className="small fw-bold mt-2 text-muted">
              <i className="bi bi-calendar-plus me-1"></i>
              Created: {formatDate(c.created_date)}
            </div>

          </div>
        </div>
      ))}

      {/* ATTACHMENT MODAL */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content rounded-4">

              <div className="modal-header">
                <h6 className="modal-title">Attachment Preview</h6>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body p-0" style={{ height: "75vh" }}>
                {modalType === "image" && (
                  <img
                    src={modalFile}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                )}

                {modalType === "pdf" && (
                  <iframe
                    src={modalFile}
                    title="PDF"
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                )}

                {["doc", "excel", "ppt", "file"].includes(modalType) && (
                  <iframe
                    src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(modalFile)}`}
                    title="Document"
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                )}
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Complaints;
