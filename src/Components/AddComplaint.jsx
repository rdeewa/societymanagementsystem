import React, { useEffect, useState } from "react";
import { BaseUrl } from "../BaseURL";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddComplaint = () => {
  const owner = JSON.parse(localStorage.getItem("flat"));
  const flat_id = owner?.flat_id;

  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({
    complaint_type: "",
    complaint_date: "",
    complaint_title: "",
    complaint_details: ""
  });
  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetchTypes();
  }, []);

  const fetchTypes = async () => {
    try {
      const res = await fetch(`${BaseUrl}/get_complaint_types.php`);
      const data = await res.json();
      setTypes(data);
    } catch (error) {
      console.error("Error fetching complaint types:", error);
      toast.error("Failed to fetch complaint types!");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!flat_id) {
      toast.error("Flat ID not found!");
      return;
    }

    const formData = new FormData();
    formData.append("complaint_type", form.complaint_type);
    formData.append("flat_id", flat_id); // include flat_id
    formData.append("complaint_date", form.complaint_date);
    formData.append("complaint_title", form.complaint_title);
    formData.append("complaint_details", form.complaint_details);
    formData.append("add_complaint", "1");

    for (let i = 0; i < files.length; i++) {
      formData.append("attachment[]", files[i]);
    }

    try {
      const res = await fetch(`${BaseUrl}/add_complaint.php`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (data.status) {
        toast.success(`Complaint registered! No: ${data.complaint_no}`);
        setForm({
          complaint_type: "",
          complaint_date: "",
          complaint_title: "",
          complaint_details: ""
        });
        setFiles([]);
      } else {
        toast.error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while submitting!");
    }
  };

  return (
    <div className="container mt-3 pb-5">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4 text-center">Add Complaint</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="complaint_type" className="form-label">
                Complaint Type <span className="text-danger">*</span>
              </label>
              <select
                id="complaint_type"
                name="complaint_type"
                className="form-select"
                value={form.complaint_type}
                onChange={handleChange}
                required
              >
                <option value="">Select Complaint</option>
                {types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.complaint_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="complaint_date" className="form-label">
                Complaint Date <span className="text-danger">*</span>
              </label>
              <input
                id="complaint_date"
                type="date"
                name="complaint_date"
                className="form-control"
                value={form.complaint_date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="complaint_title" className="form-label">
                Complaint Title <span className="text-danger">*</span>
              </label>
              <input
                id="complaint_title"
                type="text"
                name="complaint_title"
                className="form-control"
                value={form.complaint_title}
                onChange={handleChange}
                placeholder="Enter complaint title"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="attachments" className="form-label">
                Attachments
              </label>
              <input
                id="attachments"
                type="file"
                multiple
                className="form-control"
                onChange={handleFileChange}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="complaint_details" className="form-label">
                Complaint Details <span className="text-danger">*</span>
              </label>
              <textarea
                id="complaint_details"
                name="complaint_details"
                className="form-control"
                rows="5"
                value={form.complaint_details}
                onChange={handleChange}
                placeholder="Describe your complaint..."
                required
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg">
                Submit Complaint
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddComplaint;