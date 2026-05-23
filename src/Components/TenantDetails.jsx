import React, { useEffect, useState } from "react";
import { BaseUrl, ImgUrl } from "../BaseURL";

const TenantDetails = () => {
  const owner = JSON.parse(localStorage.getItem("owner"));
  const flat_id = owner?.flat_id;

  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);
  // ✅ ADD BELOW YOUR OTHER useState
  const [showModal, setShowModal] = useState(false);
  const [modalFile, setModalFile] = useState("");
  const [modalType, setModalType] = useState("");
const [previousTenants, setPreviousTenants] = useState([]);
  useEffect(() => {
    if (!flat_id) return;

    fetch(`${BaseUrl}/get_tenant_by_flat.php?flat_id=${flat_id}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setTenant(data.current);
          setPreviousTenants(data.previous || []);
        }
      })
      .finally(() => setLoading(false));
  }, [flat_id]);

  const isActive =
    !tenant?.move_out_date ||
    new Date(tenant.move_out_date) > new Date();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div className="spinner-border text-success"></div>
      </div>
    );
  }

if (!tenant || !tenant.name) {
    return (
      <div className="text-center text-muted mt-5">
        No tenant found
      </div>
    );
  }

  const getFileType = (file) => {
    if (!file) return "file";
    const ext = file.split(".").pop().toLowerCase();

    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
    if (["pdf"].includes(ext)) return "pdf";
    if (["doc", "docx"].includes(ext)) return "doc";
    if (["xls", "xlsx"].includes(ext)) return "excel";
    if (["ppt", "pptx"].includes(ext)) return "ppt";
    if (["zip", "rar"].includes(ext)) return "zip";

    return "file";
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
    <div className="container py-4">

      <div className="card border-0 shadow-sm rounded-4">

        {/* HEADER */}
        <div className="card-header text-black rounded-top-2 d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="bi bi-person me-2"></i>
            Tenant Details
          </h5>
          <span
            className={`badge ${isActive ? "bg-success" : "bg-secondary"
              } bg-opacity-10 text-${isActive ? "success" : "secondary"}`}
          >
            {isActive ? "Active Tenant" : "Vacated"}
          </span>
        </div>

        <div className="card-body">

          {/* PROFILE */}
          <div className="text-center mb-4">
            {tenant?.tenant_image ? (
              <img
                src={`${ImgUrl}/uploads/employee/${tenant.tenant_image}`}
                alt={tenant.name || "Tenant"}
                className="rounded-circle shadow"
                style={{
                  width: 90,
                  height: 90,
                  objectFit: "cover",
                  border: "3px solid #e9ecef",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            ) : (
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto shadow"
                style={{
                  width: 90,
                  height: 90,
                  background: "#d4edda",
                  fontSize: 30,
                  fontWeight: "bold",
                  color: "#198754",
                }}
              >
                {tenant?.name
                  ?.split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>
            )}

            <h6 className="mt-2 fw-bold">{tenant.name}</h6>


          </div>

          {/* DETAILS */}
          <ul className="list-group list-group-flush">

            {/* <li className="list-group-item d-flex justify-content-between">
    <span className="fw-semibold text-muted">Employee Code</span>
    <span>{tenant.employee_code || "-"}</span>
  </li> */}

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Name</span>
              <span>{tenant.name}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Email</span>
              <span>{tenant.email || "-"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Mobile</span>
              <span>{tenant.mobile || "-"}</span>
            </li>

            <li className="list-group-item">
              <span className="fw-semibold text-muted d-block mb-1">Address</span>
              <span>{tenant.address || "-"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Members</span>
              <span>{tenant.occupants || "-"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">City</span>
              <span>{tenant.city || "-"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">State</span>
              <span>{tenant.state || "-"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Pincode</span>
              <span>{tenant.pincode || "-"}</span>
            </li>

            {/* <li className="list-group-item d-flex justify-content-between">
    <span className="fw-semibold text-muted">Department</span>
    <span>{tenant.Department || "-"}</span>
  </li>

  <li className="list-group-item d-flex justify-content-between">
    <span className="fw-semibold text-muted">Department Code</span>
    <span>{tenant.Deptcode || "-"}</span>
  </li>

  <li className="list-group-item d-flex justify-content-between">
    <span className="fw-semibold text-muted">Grade</span>
    <span>{tenant.grade || "-"}</span>
  </li> */}

            {/* <li className="list-group-item d-flex justify-content-between">
    <span className="fw-semibold text-muted">Work Location</span>
    <span>{tenant.worklocation || "-"}</span>
  </li> */}

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Tenant Type</span>
              <span>{tenant.emp_type == 1 ? "Permanent" : "Rental"}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Move In</span>
              <span>{formatDate(tenant.move_in_date)}</span>
            </li>

            {/* <li className="list-group-item d-flex justify-content-between">
              <span className="fw-semibold text-muted">Move Out</span>
              <span>{formatDate(tenant.move_out_date)}</span>
            </li> */}

          </ul>


          {/* TERMS */}
          {tenant.terms_conditions && (
            <div className="mt-4">
              <h6 className="fw-semibold text-muted mb-2">
                <i className="bi bi-file-text me-2"></i>
                Terms & Conditions
              </h6>
              <div className="border rounded-3 p-3 small text-muted">
                {tenant.terms_conditions}
              </div>
            </div>
          )}


          {/* ================= TENANT ATTACHMENTS ================= */}
          <div className="mt-4">
            <h6 className="fw-semibold text-muted mb-2">
              <i className="bi bi-paperclip me-2"></i>
              Attachments
            </h6>

            <div
              style={{
                display: "flex",
                gap: "12px",
                overflowX: "auto",
                padding: "10px 6px",
                scrollSnapType: "x mandatory",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {[
                { label: "Police Verification", file: tenant.police_verification },
                { label: "Rental Agreement", file: tenant.rental_agreement },
                { label: "Tenant Aadhar", file: tenant.tenant_aadhar },
                { label: "Tenant PAN", file: tenant.tenant_pan },
              ]
                .filter((item) => item.file)
                .map((item, i) => {
                  const type = getFileType(item.file);
                  const fileUrl = `${ImgUrl}/uploads/employee/${item.file}`;

                  return (
                    <div
                      key={i}
                      onClick={() => {
                        setModalFile(fileUrl);
                        setModalType(type);
                        setShowModal(true);
                      }}
                      style={{
                        minWidth: "160px",
                        scrollSnapAlign: "start",
                        border: "1px solid #dee2e6",
                        borderRadius: "10px",
                        padding: "10px",
                        textAlign: "center",
                        background: "#fff",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                        cursor: "pointer",
                      }}
                    >
                      {/* IMAGE */}
                      {type === "image" ? (
                        <img
                          src={fileUrl}
                          alt={item.label}
                          style={{
                            height: "90px",
                            width: "100%",
                            objectFit: "contain",
                            borderRadius: "6px",
                          }}
                        />
                      ) : (
                        <i
                          className={`bi ${type === "pdf"
                              ? "bi-file-earmark-pdf text-danger"
                              : type === "doc"
                                ? "bi-file-earmark-word text-primary"
                                : type === "excel"
                                  ? "bi-file-earmark-excel text-success"
                                  : type === "ppt"
                                    ? "bi-file-earmark-ppt text-warning"
                                    : type === "zip"
                                      ? "bi-file-earmark-zip text-secondary"
                                      : "bi-file-earmark text-muted"
                            }`}
                          style={{ fontSize: "42px" }}
                        />
                      )}

                      <div className="small mt-2 text-muted fw-semibold">
                        {item.label}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      {/* ================= PREVIEW MODAL ================= */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content rounded-4">

              <div className="modal-header">
                <h6 className="modal-title">Attachment Preview</h6>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body p-0" style={{ height: "75vh" }}>
                {/* IMAGE */}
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

                {/* PDF */}
                {modalType === "pdf" && (
                  <iframe
                    src={modalFile}
                    title="PDF"
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                )}

                {/* DOC / XLS / PPT */}
                {["doc", "excel", "ppt", "file"].includes(modalType) && (
                  <iframe
                    src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                      modalFile
                    )}`}
                    title="Document"
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

{previousTenants.length > 0 && (
  <div className="mt-4">

    <div className="accordion" id="tenantAccordion">

      <div className="accordion-item border-0 shadow-sm rounded-3">

        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed fw-semibold"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#previousTenants"
          >
            <i className="bi bi-clock-history me-2"></i>
            Previous Tenants ({previousTenants.length})
          </button>
        </h2>

        <div
          id="previousTenants"
          className="accordion-collapse collapse"
          data-bs-parent="#tenantAccordion"
        >
          <div
            className="accordion-body"
            style={{
              maxHeight: "300px",
              overflowY: "auto"
            }}
          >

            {previousTenants.map((t, i) => (
              <div
                key={i}
                className="border rounded-3 p-2 mb-2 small"
              >

                <div className="fw-bold">{t.name}</div>

                <div className="text-muted">
                  {t.mobile || "-"}
                </div>

                <div className="text-muted">
                  {t.email || "-"}
                </div>

                <div className="mt-1">
                  <span className="badge bg-light text-dark me-2">
                    In: {formatDate(t.move_in_date)}
                  </span>

                  <span className="badge bg-light text-dark">
                    Out: {formatDate(t.move_out_date)}
                  </span>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>

    </div>

  </div>
)}

    </div>
  );
};

export default TenantDetails;
