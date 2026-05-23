import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BaseUrl, FileUrl } from "../BaseURL";
import { PDFDownloadLink } from "@react-pdf/renderer";
import MaintenanceBillPDF from "./MaintenanceBillPDF";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { pdf } from "@react-pdf/renderer";
import { FileOpener } from "@capacitor-community/file-opener";
import { Toast } from "@capacitor/toast";
import BillPDF from "./BillPDF";

const BillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const owner = JSON.parse(localStorage.getItem("flat"));
  const flat_id = owner?.flat_id;

  const [showModal, setShowModal] = useState(false);
  const [modalFile, setModalFile] = useState("");
  const [modalType, setModalType] = useState("");
  const [bill, setBill] = useState(null);

  const downloadPDF = async () => {
    try {
      if (!bill) {
        await Toast.show({
          text: "Bill not loaded yet",
          duration: "short",
        });
        return;
      }

      const fileName = `bill_${bill.bill_no}.pdf`;

      const blob = await pdf(
        <BillPDF bill={bill} />
      ).toBlob();

      const arrayBuffer = await blob.arrayBuffer();
      const base64Data = btoa(
        new Uint8Array(arrayBuffer).reduce(
          (data, byte) => data + String.fromCharCode(byte),
          ""
        )
      );

      await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: Directory.Documents,
      });

      const fileUri = await Filesystem.getUri({
        path: fileName,
        directory: Directory.Documents,
      });

      await FileOpener.open({
        filePath: fileUri.uri,
        contentType: "application/pdf",
      });

      await Toast.show({
        text: "PDF Saved & Opened Successfully!",
        duration: "long",
      });
    } catch (error) {
      console.error("Download Error:", error);

      await Toast.show({
        text: "Failed to download PDF",
        duration: "long",
      });
    }
  };

  const handlePayment = async () => {
    try {
      const res = await fetch(`${BaseUrl}/save_payment.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bill_id: bill.id,
          flat_id: flat_id,
          amount: bill.amount,
          payment_mode: "Online",
          transaction_id: "TXN" + Date.now(),
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        alert("Payment Successful");

        // 🔥 instant UI update
        setBill(prev => ({
          ...prev,
          status: "paid",
          paid_amount: prev.amount,
          total_due: 0
        }));
      } else {
        alert(data.message);
      }

    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    if (!flat_id) return;

    const fetchBill = async () => {
      try {
        const res = await fetch(`${BaseUrl}/get_bills_by_flat.php?flat_id=${flat_id}`);
        const text = await res.text();
        if (!text) throw new Error("Empty response from server");

        const data = JSON.parse(text);

        if (data.status === "success" && Array.isArray(data.bills)) {
          // Normalize bills
          let bills = data.bills.map(b => ({
            ...b,
            bill_date: new Date(b.bill_date),
            status: (b.status || "").trim().toLowerCase(),
          }));

          // Sort: latest first
          bills.sort((a, b) => b.bill_date - a.bill_date);

          let selectedBill;

          // 1️⃣ Pick bill by URL id param
          if (id) {
            selectedBill = bills.find(b => String(b.id) === String(id));
          }

          // 2️⃣ If not found, pick latest unpaid
          if (!selectedBill) {
            selectedBill = bills.find(b => b.status === "unpaid");
          }

          // 3️⃣ If still not found (all paid), pick latest bill
          if (!selectedBill) {
            selectedBill = bills[0];
          }

          setBill(selectedBill);
        } else {
          console.error("API Error:", data.message);
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    };

    fetchBill();
  }, [id, flat_id]);

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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

  if (!bill) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }
  const isPaid = (bill?.status || "").toLowerCase().trim() === "paid";
  return (
    <div className="container mt-3 pb-5">
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div>
              <h6 className="fw-bold mb-0">
                <i className="bi bi-receipt text-primary me-2"></i>
                {bill.bill_title}
              </h6>
              <small className="text-muted">Bill No: {bill.bill_no}</small>
            </div>

            <span className={`badge ${isPaid ? "bg-success" : "bg-danger"}`}>
              {isPaid ? "Paid" : "Unpaid"}
            </span>
          </div>

          <hr className="my-2" />

          {/* Amounts */}
          <div className="row text-center mb-2">
            {/* Amount */}
            <div className="col-6 col-md-3 mb-2">
              <div className="text-muted fw-bold">Amount</div>

              <div
                className={`fw-semibold ${isPaid ? "text-success" : "text-danger"}`}
              >
                ₹{bill.amount}
              </div>

              <small className="text-muted d-block">
                {isPaid
                  ? "Paid amount"
                  : Number(bill.total_due) > Number(bill.amount)
                    ? "Current month charge"
                    : "Current month"}
              </small>
            </div>

            {/* Total Due */}
            {!isPaid &&
              Number(bill.total_due) > Number(bill.amount) && (
                <div className="col-6 col-md-3 mb-2">
                  <div className="text-muted fw-bold">Total Due</div>
                  <div className="fw-semibold text-warning">
                    ₹{bill.total_due}
                  </div>
                  <small className="text-muted d-block">
                    Includes previous unpaid bills
                  </small>
                </div>
              )}

            <div className="col-6 col-md-3 mb-2">
              <div className="text-muted fw-bold">Bill Date</div>
              <div>{formatDate(bill.bill_date)}</div>
            </div>

            <div className="col-6 col-md-3 mb-2">
              <div className="text-muted fw-bold">Due Date</div>
              <div className="text-danger">
                {formatDate(bill.due_date)}
              </div>
            </div>
          </div>

          {/* Paid Message */}
          {isPaid && (
            <div className="alert alert-success text-center fw-semibold mt-2">
              ✅ This bill has been paid
            </div>
          )}
        </div>
      </div>

      {/* INFO */}
      <div className="card shadow-sm mb-3">

        <div className="card-header fw-bold bg-light d-flex justify-content-between align-items-center">
          <span>Bill Information</span>
          {isPaid && (
            <span
              className="badge bg-light text-dark border"
              style={{ fontSize: "14px", cursor: "pointer" }}
              onClick={() => navigate(`/paymentinfo/${bill.id}`)}
            >
              Payment Info
            </span>
          )}
        </div>
        <div className="card-body p-0">
          
          <table className="table mb-0">
            <tbody>
              <tr>
                <th>Month</th>
                <td>{bill.month}</td>
              </tr>
              <tr>
                <th>Vendor</th>
                <td>{bill.vendor_name}</td>
              </tr>
              <tr>
                <th>Remark</th>
                <td>{bill.remark || "-"}</td>
              </tr>
              <tr>
                <td colSpan="2">
                  <div className="d-grid mt-3">
                    <button
                      className="btn btn-success fw-bold"
                      onClick={downloadPDF}
                    >
                      Download Bill PDF
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <PDFDownloadLink
        document={<BillPDF bill={bill} />}
        fileName={`bill_${bill.bill_no}.pdf`}
      >
        {({ loading }) =>
          loading ? "Generating PDF..." : "Download Bill PDF"
        }

      </PDFDownloadLink>

      {/* Proceed to Payment */}
      {!isPaid && (
        <div className="d-grid mt-3">
          <button
            className="btn btn-primary fw-bold"
            onClick={handlePayment}
          >
            Proceed to Payment
          </button>
        </div>
      )}

      {/* Attachment */}
      {/* {bill.billAttachment && (
        <div className="card shadow-sm mb-4">
          <div className="card-header fw-bold bg-light">
            Attachment
          </div>
          <div className="card-body">
            <div
              className="text-primary fw-semibold"
              role="button"
              onClick={() => {
                const type = getFileType(bill.billAttachment);
                setModalFile(
                  `${FileUrl}/uploads/flats/${bill.billAttachment}`
                );
                setModalType(type);
                setShowModal(true);
              }}
            >
              <i className="bi bi-paperclip me-1"></i>
              View Bill Attachment
            </div>
          </div>
        </div>
      )} */}

      {/* MODAL */}
      {/* {showModal && (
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
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                  />
                )}

                {["doc", "excel", "ppt", "file"].includes(
                  modalType
                ) && (
                    <iframe
                      src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                        modalFile
                      )}`}
                      title="Document"
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                      }}
                    />
                  )}
              </div>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default BillDetails;