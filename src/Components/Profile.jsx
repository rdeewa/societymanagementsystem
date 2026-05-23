import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BaseUrl, ImgUrl } from "../BaseURL";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Profile = () => {
  const [owner, setOwner] = useState(null);
  const [subOwner, setSubOwner] = useState(null);
  const [originalOwner, setOriginalOwner] = useState(null);
  const [originalSubOwner, setOriginalSubOwner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [ownerFile, setOwnerFile] = useState(null);
  const [subOwnerFile, setSubOwnerFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ownerData = JSON.parse(localStorage.getItem("flat"));
    if (!ownerData) {
      toast.error("Flat not found");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(
          `${BaseUrl}/get_flat_details.php?flat_id=${ownerData.flat_id}`
        );
        const data = await res.json();

        if (data.status === "success") {
          // Main owner
          const profileData = {
            flat_id: ownerData.flat_id,
            name: data.flat.owner_name || "",
            email: data.flat.owner_email || "",
            mobile: data.flat.owner_mobile || "",
            pan: data.flat.owner_pan || "",
            aadhar: data.flat.owner_aadhar || "",
            owner_image: data.flat.owner_image || "",
          };
          console.log("OWNER STATE:", owner);
          // Sub-owner
          const subProfile = {
            name: data.flat.sub_owner_name || "",
            email: data.flat.sub_owner_email || "",
            mobile: data.flat.sub_owner_mobile || "",
            pan: data.flat.sub_owner_pan || "",
            aadhar: data.flat.sub_owner_aadhar || "",
            sub_owner_image: data.flat.sub_owner_image || "",
          };

          setOwner(profileData);
          setOriginalOwner(profileData);

          setSubOwner(subProfile);
          setOriginalSubOwner(subProfile);
        } else {
          toast.error(data.message);
        }
      } catch (e) {
        toast.error("Server not reachable");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e, type = "owner") => {
    const { name, value } = e.target;

    const updateFn = type === "owner" ? setOwner : setSubOwner;

    if (name === "mobile") {
      if (/^\d{0,10}$/.test(value)) {
        updateFn(prev => ({ ...prev, [name]: value }));
      }
      return;
    }

    if (name === "aadhar") {
      if (/^\d{0,12}$/.test(value)) {
        updateFn(prev => ({ ...prev, [name]: value }));
      }
      return;
    }

    if (name === "pan") {
      updateFn(prev => ({ ...prev, [name]: value.toUpperCase() }));
      return;
    }

    updateFn(prev => ({ ...prev, [name]: value }));
  };

  const hasChanges = () =>
    JSON.stringify(owner) !== JSON.stringify(originalOwner) ||
    JSON.stringify(subOwner) !== JSON.stringify(originalSubOwner);

  const validateProfile = (profile) => {
    if (!profile.name.trim()) {
      toast.error("Name is required");
      return false;
    }

    if (!/^\d{10}$/.test(profile.mobile)) {
      toast.error("Mobile must be exactly 10 digits");
      return false;
    }

    if (profile.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(profile.pan)) {
      toast.error("Invalid PAN format (Example: ABCDE1234F)");
      return false;
    }

    if (profile.aadhar && !/^\d{12}$/.test(profile.aadhar)) {
      toast.error("Aadhar must be exactly 12 digits");
      return false;
    }

    return true;
  };

  const handleUpdate = async () => {
    if (!validateProfile(owner)) return;
    if (!validateProfile(subOwner)) return;

    setSaving(true);

    try {
      const formData = new FormData();

      // owner
      formData.append("flat_id", owner.flat_id);
      formData.append("name", owner.name);
      formData.append("mobile", owner.mobile);
      formData.append("pan", owner.pan);
      formData.append("aadhar", owner.aadhar);

      // sub-owner
      formData.append("sub_name", subOwner.name);
      formData.append("sub_email", subOwner.email);
      formData.append("sub_mobile", subOwner.mobile);
      formData.append("sub_pan", subOwner.pan);
      formData.append("sub_aadhar", subOwner.aadhar);

      // images
      if (ownerFile) formData.append("owner_image", ownerFile);
      if (subOwnerFile) formData.append("sub_owner_image", subOwnerFile);

      const res = await fetch(`${BaseUrl}/update_profile.php`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status === "success") {
        toast.success("Profile updated successfully");

        if (data.owner_image) {
          setOwner(prev => ({ ...prev, owner_image: data.owner_image }));
        }

        if (data.sub_owner_image) {
          setSubOwner(prev => ({ ...prev, sub_owner_image: data.sub_owner_image }));
        }

        setOriginalOwner(owner);
        setOriginalSubOwner(subOwner);
        setOwnerFile(null);
        setSubOwnerFile(null);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setSaving(false);
    }
  };

  const uploadProfileImage = async (file, type) => {
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("flat_id", owner.flat_id);

      if (type === "owner") {
        formData.append("owner_image", file);
      } else {
        formData.append("sub_owner_image", file);
      }

      const res = await fetch(`${BaseUrl}/update_profile.php`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status === "success") {
        toast.success("Profile photo updated");

        // 🔥 instant UI update
        if (type === "owner" && data.owner_image) {
          setOwner(prev => ({ ...prev, owner_image: data.owner_image }));
        }

        if (type === "sub" && data.sub_owner_image) {
          setSubOwner(prev => ({ ...prev, sub_owner_image: data.sub_owner_image }));
        }
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Image upload failed");
    }
  };

  if (loading || !owner) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();



  return (
    <div className="min-vh-100" style={{ background: "#f6f7fb" }}>
      <ToastContainer
        position="top-center"
        limit={1}
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable={false}
      />

      {/* OWNER SECTION */}
      <div
        className="text-white pt-4 pb-5 position-relative"
        style={{
          background: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <div className="position-relative d-flex align-items-center justify-content-center">
          <button
            onClick={() => navigate(-1)}
            className="position-absolute start-0 ms-3"
            style={{
              background: "rgba(255,255,255,0.95)",
              color: "#4e54c8",
              borderRadius: "50%",
              width: "42px",
              height: "42px",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            <i className="bi bi-arrow-left fs-5"></i>
          </button>

          <div style={{ fontSize: "19px", fontWeight: 700, letterSpacing: "0.5px" }}>
            Your Profile
          </div>
        </div>

        {/* PROFILE IMAGES */}
        <div className="d-flex justify-content-center mt-3 gap-4 flex-wrap">

          {/* OWNER IMAGE */}
          <div className="text-center position-relative">

            <div style={{ position: "relative", display: "inline-block" }}>
              {owner?.owner_image ? (
                <img
                  // src={`${ImgUrl}/uploads/flats/${owner.owner_image}`}  
                  src={`${ImgUrl}/uploads/flats/${owner.owner_image}?t=${Date.now()}`}
                  alt={owner.name || "Owner"}
                  className="rounded-circle shadow"
                  style={{
                    width: 90,
                    height: 90,
                    objectFit: "cover",
                    border: "3px solid rgba(255,255,255,0.6)",
                  }}
                />
              ) : (
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center shadow"
                  style={{
                    width: 90,
                    height: 90,
                    background: "#a393cc7a",
                    fontSize: 34,
                    fontWeight: "bold",
                  }}
                >
                  {getInitials(owner?.name)}
                </div>
              )}

              {/* ➕ ICON */}
              <label
                style={{
                  position: "absolute",
                  bottom: -2,
                  right: -2,
                  background: "#000000",
                  borderRadius: "50%",
                  width: 28,
                  height: 28,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
                  border: "2px solid #a18cd1",
                }}
              >
                <i className="bi bi-plus-lg" style={{ fontSize: 14 }}></i>

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files[0];
                    uploadProfileImage(file, "owner");
                  }}
                />
              </label>
            </div>

            <div className="small mt-1">{owner.name}</div>
          </div>

          {subOwner?.name && (
            <div className="text-center position-relative">

              <div style={{ position: "relative", display: "inline-block" }}>
                {subOwner?.sub_owner_image ? (
                  <img
                    // src={`${ImgUrl}/uploads/flats/${subOwner.sub_owner_image}`}
                    src={`${ImgUrl}/uploads/flats/${subOwner.sub_owner_image}?t=${Date.now()}`}
                    alt={subOwner.name || "Sub Owner"}
                    className="rounded-circle shadow"
                    style={{
                      width: 90,
                      height: 90,
                      objectFit: "cover",
                      border: "3px solid rgba(255,255,255,0.6)",
                    }}
                  />
                ) : (
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center shadow"
                    style={{
                      width: 90,
                      height: 90,
                      background: "#a393cc7a",
                      fontSize: 34,
                      fontWeight: "bold",
                    }}
                  >
                    {getInitials(subOwner?.name)}
                  </div>
                )}

                {/* ➕ ICON */}
                <label
                  style={{
                    position: "absolute",
                    bottom: -2,
                    right: -2,
                    background: "#050505",
                    borderRadius: "50%",
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
                    border: "2px solid #a18cd1",
                  }}
                >
                  <i className="bi bi-plus-lg" style={{ fontSize: 14 }}></i>

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      uploadProfileImage(file, "sub");
                    }}
                  />
                </label>
              </div>

              <div className="small mt-1">{subOwner.name}</div>
            </div>
          )}
        </div>

        {/* <h5 className="mt-2 mb-1 text-center">{owner.name}</h5> */}
      </div>

      <div className="container" style={{ marginTop: -40, paddingBottom: 40 }}>

        {/* OWNER CARD */}
        <div className="card border-0 shadow rounded-4 p-4 mb-4">
          <h6 className="mb-3 fw-bold">Owner Details</h6>

          <div className="mb-3">
            <small className="text-muted">Full Name</small>
            <input
              type="text"
              name="name"
              value={owner.name}
              onChange={(e) => handleChange(e, "owner")}
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">Email (cannot change)</small>
            <input
              type="email"
              value={owner.email}
              disabled
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">Phone Number</small>
            <input
              type="text"
              name="mobile"
              value={owner.mobile}
              onChange={(e) => handleChange(e, "owner")}
              maxLength="10"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">PAN Number</small>
            <input
              type="text"
              name="pan"
              value={owner.pan}
              onChange={(e) => handleChange(e, "owner")}
              maxLength="10"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div>
            <small className="text-muted">Aadhar Number</small>
            <input
              type="text"
              name="aadhar"
              value={owner.aadhar}
              onChange={(e) => handleChange(e, "owner")}
              maxLength="12"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>
        </div>

        {/* SUB OWNER CARD */}
        {subOwner && (subOwner.name || subOwner.email || subOwner.mobile) && (
        <div className="card border-0 shadow rounded-4 p-4 mb-4">
          <h6 className="mb-3 fw-bold">Sub-Owner Details</h6>

          <div className="mb-3">
            <small className="text-muted">Full Name</small>
            <input
              type="text"
              name="name"
              value={subOwner.name}
              onChange={(e) => handleChange(e, "sub")}
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">Email (cannot change)</small>
            <input
              type="email"
              value={subOwner.email}
              disabled
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">Phone Number</small>
            <input
              type="text"
              name="mobile"
              value={subOwner.mobile}
              onChange={(e) => handleChange(e, "sub")}
              maxLength="10"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div className="mb-3">
            <small className="text-muted">PAN Number</small>
            <input
              type="text"
              name="pan"
              value={subOwner.pan}
              onChange={(e) => handleChange(e, "sub")}
              maxLength="10"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>

          <div>
            <small className="text-muted">Aadhar Number</small>
            <input
              type="text"
              name="aadhar"
              value={subOwner.aadhar}
              onChange={(e) => handleChange(e, "sub")}
              maxLength="12"
              className="form-control rounded-3 bg-light border-0 mt-1"
            />
          </div>
        </div>
        )}
        {/* COMMON UPDATE BUTTON */}
        <button
          onClick={handleUpdate}
          disabled={!hasChanges() || saving}
          className="btn w-100 text-white rounded-3 py-3 shadow"
          style={{
            background: hasChanges()
              ? "linear-gradient(135deg, #a18cd1, #fbc2eb)"
              : "#cccccc",
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 0.3,
          }}
        >
          {saving ? "Updating..." : "Update Profile"}
        </button>

      </div>
    </div>
  );
};

export default Profile;
