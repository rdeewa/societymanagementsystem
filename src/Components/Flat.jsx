// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { BaseUrl, FileUrl } from "../BaseURL";

// const Flat = () => {
//   const navigate = useNavigate();
//   const [flat, setFlat] = useState(null);
//   const [loading, setLoading] = useState(true);

//   /* ===== MODAL STATES ===== */
//   const [showModal, setShowModal] = useState(false);
//   const [modalFile, setModalFile] = useState("");
//   const [modalType, setModalType] = useState("");

//   useEffect(() => {
//     const ownerData = JSON.parse(localStorage.getItem("flat"));
//     if (!ownerData) {
//       setLoading(false);
//       return;
//     }

//     fetch(`${BaseUrl}/get_flat_details.php?flat_id=${ownerData.flat_id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.status === "success") setFlat(data.flat);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const getFileType = (file) => {
//     const ext = file.split(".").pop().toLowerCase();
//     if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
//     if (["pdf"].includes(ext)) return "pdf";
//     if (["doc", "docx"].includes(ext)) return "doc";
//     if (["xls", "xlsx"].includes(ext)) return "excel";
//     if (["ppt", "pptx"].includes(ext)) return "ppt";
//     if (["zip", "rar"].includes(ext)) return "zip";
//     return "file";
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center vh-100">
//         <div className="spinner-border text-primary" role="status"></div>
//       </div>
//     );
//   }

//   if (!flat) {
//     return (
//       <div className="d-flex justify-content-center align-items-center vh-100">
//         <h5 className="text-danger">Flat details not found</h5>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4 pb-5">

//       {/* Flat Header */}
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h5 className="fw-bold text-primary mb-1">
//           Flat Info ({flat.block_number}-Wing {flat.flat_number})
//         </h5>
//         <span className="badge bg-secondary text-light fs-6">
//           {flat.flat_category || "Residential"}
//         </span>
//       </div>

//       <div className="row g-4">

//         {/* Flat Information */}
//         <div className="col-md-6">
//           <div className="card shadow-sm h-100">
//             <div className="card-header fw-bold bg-light text-secondary">Flat Information</div>
//             <div className="card-body p-3">
//               <ul className="list-group list-group-flush">
//                 {/* <li className="list-group-item"><strong>Flat Number:</strong> {flat.flat_number || "-"}</li> */}
//                 <li className="list-group-item"><strong>Floor no:</strong> {flat.floor || "-"}</li>
//                 <li className="list-group-item"><strong>Wing:</strong> {flat.block_number || "-"}</li>
//                 <li className="list-group-item"><strong>Flat Type:</strong> {flat.flat_type || "-"}</li>
//                 <li className="list-group-item"><strong>Area:</strong> {flat.area || "-"}</li>
//                 <li className="list-group-item"><strong>Parking Area:</strong> {flat.garage || "-"}</li>
//                 <li className="list-group-item">
//                   <strong>Alloted:</strong>{" "}
//                   <span className={`badge ${flat.alloted ? "bg-success" : "bg-secondary"}`}>
//                     {flat.alloted ? "Yes" : "No"}
//                   </span>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//       </div>

//       {/* Society Information */}
//       <div className="card shadow-sm mt-4">
//         <div className="card-header fw-bold bg-light text-secondary">Society Name</div>
//         <div className="card-body">
//           <p className="mb-0"><strong>Name:</strong> {flat.societyName || "-"}</p>
//         </div>
//       </div>

//       {/* Attachment */}
//       {flat.attachment && (
//         <div className="card shadow-sm mt-4">
//           <div className="card-header fw-bold bg-light text-secondary">Attachment</div>
//           <div className="card-body">
//             <div
//               style={{ cursor: "pointer" }}
//               onClick={() => {
//                 const type = getFileType(flat.attachment);
//                 const url = `${FileUrl}/uploads/flats/${flat.attachment}`;
//                 setModalFile(url);
//                 setModalType(type);
//                 setShowModal(true);
//               }}
//             >
//               {getFileType(flat.attachment) === "image" ? (
//                 <img
//                   src={`${FileUrl}/uploads/flats/${flat.attachment}`}
//                   alt="attachment"
//                   className="img-fluid rounded-3 shadow-sm"
//                   style={{ maxHeight: "200px" }}
//                 />
//               ) : (
//                 <div className="p-3 bg-light border rounded-3 shadow-sm">
//                   <i className="bi bi-file-earmark-text me-2"></i>
//                   {flat.attachment.split("/").pop()}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL */}
//       {showModal && (
//         <div
//           className="modal fade show"
//           style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
//         >
//           <div className="modal-dialog modal-dialog-centered modal-lg">
//             <div className="modal-content rounded-4">

//               <div className="modal-header">
//                 <h6 className="modal-title">Attachment Preview</h6>
//                 <button className="btn-close" onClick={() => setShowModal(false)} />
//               </div>

//               <div className="modal-body p-0" style={{ height: "75vh" }}>
//                 {modalType === "image" && (
//                   <img
//                     src={modalFile}
//                     alt=""
//                     style={{ width: "100%", height: "100%", objectFit: "contain" }}
//                   />
//                 )}
//                 {modalType === "pdf" && (
//                   <iframe
//                     src={modalFile}
//                     title="PDF"
//                     style={{ width: "100%", height: "100%", border: "none" }}
//                   />
//                 )}
//                 {["doc", "excel", "ppt", "zip", "file"].includes(modalType) && (
//                   <iframe
//                     src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(modalFile)}`}
//                     title="Document"
//                     style={{ width: "100%", height: "100%", border: "none" }}
//                   />
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Flat;
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BaseUrl } from "../BaseURL";

const Flat = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {

    const ownerData = JSON.parse(localStorage.getItem("owner"));

    if (!ownerData || !ownerData.flat_id) {
      setLoading(false);
      return;
    }

    fetch(`${BaseUrl}/get_flat_details.php?flat_id=${ownerData.flat_id}`)
      .then(res => res.json())
      .then(res => {
        if (res.status === "success") {
          setData(res);
        }
      })
      .finally(() => setLoading(false));

  }, []);


  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    )
  }

  if (!data) {
    return <div className="text-center mt-5">No Data Found</div>
  }

  const flat = data?.current || {};
  const allotments = data?.allotments || [];
  const complaints = data?.complaints || [];
  const assets = data?.assets || [];
  const bills = data?.bills || [];
  const meters = data?.meters || [];

  return (

    <div className="container py-3">

      {/* HEADER */}

      {/* <div className="card border-0 shadow-sm mb-3">
        <div className="card-body d-flex align-items-center">

          <div className="flat-avatar">
            <i className="bi bi-building"></i>
          </div>

          <div>
            <h5 className="mb-0 fw-bold">
              Flat {flat.block_number}-{flat.flat_number}
            </h5>

            <small className="text-muted">
              {flat.societyName}
            </small>
          </div>

        </div>
      </div> */}


      {/* TAB NAV */}

      <div className="flat-tabs mb-3">

        {[
          { key: "details", icon: "house", label: "Details" },
          // { key: "allotment", icon: "people", label: "Allotment" },
          { key: "complaints", icon: "exclamation-circle", label: "Complaints" },
          // { key: "assets", icon: "box", label: "Assets" },
          { key: "bills", icon: "receipt", label: "Bills" },
          // { key: "meters", icon: "speedometer2", label: "Meters" }
        ].map(tab => (

          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
          >

            <i className={`bi bi-${tab.icon}`}></i>
            {tab.label}

          </button>

        ))}

      </div>



      {/* DETAILS */}

      {activeTab === "details" && (
        <div className="container-fluid mt-3">

          <div className="card shadow-sm">
            <div className="card-body">

              {/* HEADER */}
              <div className="d-flex align-items-center mb-3">
                <i className="bi bi-house-door fs-3 text-primary me-3"></i>
                <div>
                  <h5 className="fw-bold mb-0">Flat Information</h5>
                  <small className="text-muted">
                    Basic details about your flat
                  </small>
                </div>
              </div>

              <hr />

              <div className="row g-3 small">

                <div className="col-md-4">
                  <div className="fw-bold">Flat Number</div>
                  <div className="fw-semibold">
                    {flat.block_number}-{flat.flat_number}
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="fw-bold">Flat Type</div>
                  <div className="fw-semibold">{flat.flat_type}</div>
                </div>

                <div className="col-md-4">
                  <div className="fw-bold">Area</div>
                  <div className="fw-semibold">{flat.area}</div>
                </div>

                <div className="col-md-4">
                  <div className="fw-bold">Floor</div>
                  <div className="fw-semibold">{flat.floor}</div>
                </div>

                <div className="col-md-4">
                  <div className="fw-bold">Owner Name</div>
                  <div className="fw-semibold">{flat.name}</div>
                </div>

                <div className="col-12">
                  <div className="fw-bold">Address</div>
                  <div className="fw-semibold">{flat.address || "-"}</div>
                </div>

              </div>

            </div>
          </div>

        </div>
      )}



      {/* ALLOTMENT */}

      {/* {activeTab === "allotment" && (

        <div className="card shadow-sm border-0">

          <div className="card-header bg-white fw-bold">
            <i className="bi bi-people me-2"></i>
            Allotment History
          </div>

          <div className="card-body">

            {allotments.length === 0 && <Empty title="No Allotment History" />}

            <div className="timeline">

              {allotments.map((a, i) => (
                <div key={i} className="timeline-item">

                  <div className="timeline-icon">
                    <i className="bi bi-person"></i>
                  </div>

                  <div className="timeline-content">

                    <div className="fw-bold">{a.name}</div>

                    <div className="text-muted small">
                      Employee : {a.employee_code}
                    </div>

                    <div className="small mt-1">
                      Move In : {a.move_in_date}
                    </div>

                    <div className="small">
                      Move Out : {a.move_out_date || "-"}
                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>

      )} */}



      {/* COMPLAINTS */}

      {activeTab === "complaints" && (
        <div className="container-fluid mt-3">

          {complaints.length === 0 && (
            <div className="text-center text-muted my-4">
              No complaints found
            </div>
          )}

          {complaints.map((c, i) => {

            const statusMap = {
              0: { text: "Pending", class: "bg-warning text-dark" },
              1: { text: "In Progress", class: "bg-info text-dark" },
              2: { text: "Closed", class: "bg-success" }
            };

            const status = statusMap[c.complaint_status] || {
              text: "Unknown",
              class: "bg-secondary"
            };

            return (
              <div key={i} className="card shadow-sm mb-3">

                <div className="card-body">

                  {/* TITLE + STATUS */}
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-bold mb-0">
                      <i className="bi bi-file-earmark-text text-warning me-2"></i>
                      {c.complaint_title}
                    </h6>

                    <span className={`badge ${status.class}`}>
                      {status.text}
                    </span>
                  </div>

                  {/* META */}
                  <div className="small text-muted mb-2">
                    <i className="bi bi-hash me-1"></i>
                    {c.complaint_no}
                  </div>

                  <hr className="my-2" />

                  {/* DETAILS */}
                  <div className="row small g-2 mb-2">

                    <div className="col-md-4">
                      <div className="fw-bold">Raised On</div>
                      <div className="fw-semibold">
                        {formatDate(c.complaint_date)}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="fw-bold">Assigned To</div>
                      <div className="fw-semibold">
                        {c.task_assigned || "Not Assigned"}
                      </div>
                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <div className="bg-light rounded p-2 small">
                    <div className="fw-bold mb-1">
                      Complaint Details
                    </div>
                    <div className="fw-semibold">
                      {c.complaint_details}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      )}



      {/* ASSETS */}

      {/* {activeTab === "assets" && (

        <div className="row g-3">

          {assets.length === 0 && <Empty title="No Assets" />}

          {assets.map((a, i) => (
            <div key={i} className="col-md-3 col-6">

              <div className="asset-card">

                <i className="bi bi-box fs-3 text-primary"></i>

                <div className="fw-semibold mt-2">
                  {a.name}
                </div>

                <div className="text-muted small">
                  {a.type}
                </div>

                <div className="badge bg-light text-dark mt-2">
                  Qty : {a.quantity}
                </div>

              </div>

            </div>
          ))}

        </div>

      )} */}



      {/* BILLS */}

      {activeTab === "bills" && (
        <div className="container-fluid mt-3">

          {bills.length === 0 && (
            <div className="text-center text-muted my-4">
              No Bills Found
            </div>
          )}

          {bills.map((b, i) => (
            <div key={i} className="card shadow-sm mb-3">

              <div className="card-body">

                {/* TITLE + AMOUNT */}
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0">
                    <i className="bi bi-file-earmark-text text-primary me-2"></i>
                    {b.bill_title}
                  </h6>

                  <span className="badge bg-primary fs-6">
                    ₹{b.amount}
                  </span>
                </div>

                <hr className="my-2" />

                <div className="row small g-2">

                  <div className="col-md-4">
                    <div className="fw-bold">Month</div>
                    <div className="fw-semibold">{b.month}</div>
                  </div>

                  <div className="col-md-4">
                    <div className="fw-bold">Work</div>
                    <div className="fw-semibold">{b.work_name}</div>
                  </div>

                  <div className="col-md-4">
                    <div className="fw-bold">Bill Date</div>
                    <div className="fw-semibold">
                      {formatDate(b.bill_date)}
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="fw-bold">Due Date</div>
                    <div className="fw-semibold text-danger">
                      {formatDate(b.due_date)}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="fw-bold">Remark</div>
                    <div className="fw-semibold">{b.remark}</div>
                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}



      {/* METERS */}

      {/* {activeTab === "meters" && (
        <div className="row g-3">

          {meters.length === 0 && <Empty title="No Meters" />}

          {meters.map((m, i) => (
            <div key={i} className="col-md-3 col-6">

              <div className="card border-0 shadow-sm text-center h-100">

                <div className="card-body">

                  <i className="bi bi-speedometer2 fs-3 text-primary mb-2"></i>

                  <div className="fw-semibold">{m.meter_reading_type}</div>

                  <div className="small text-muted">
                    Meter No: {m.meter_no}
                  </div>

                  <div className="small">
                    Reading: {m.meter_reading_no}
                  </div>

                  <div className="small text-muted">
                    Provider: {m.service_provider}
                  </div>

                  <div className="small text-muted">
                    Date: {formatDate(m.date)}
                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>
      )} */}

    </div>

  );
};



/* COMPONENTS */

const InfoRow = ({ label, value }) => (

  <div className="col-md-6">

    <label className="text-muted small">{label}</label>

    <div className="fw-semibold">
      {value || "-"}
    </div>

  </div>

);

const Empty = ({ title }) => (

  <div className="alert alert-light text-center">
    {title}
  </div>

);

export default Flat;