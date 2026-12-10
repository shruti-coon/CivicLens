import { useState } from "react";
import "./ReportIssue.css";
import { complaintAPI } from "../services/api";

import {
  MapPin,
  AlertCircle,
  FileText,
  Upload,
  X,
  Send,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function ReportIssue() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    priority: "Medium",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    "Road Damage / Potholes",
    "Garbage & Sanitation",
    "Water Supply",
    "Streetlight / Electricity",
    "Drainage & Sewage",
    "Public Infrastructure",
    "Other",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview(null);
  };

  // Submit complaint to FastAPI backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const complaintData = {
        title: formData.title,
        category: formData.category,
        description: formData.description,
        location: formData.location,
        priority: formData.priority,
        image_filename: image?.name || null,
      };

      const response = await complaintAPI.create(complaintData);

      console.log("Complaint created successfully:", response);

      setSubmittedComplaint(response);
      setSubmitted(true);
    } catch (err) {
      console.error("Complaint submission failed:", err);

      const errorMessage =
        err.response?.data?.detail ||
        err.message ||
        "Something went wrong. Please try again.";

      setError(
        typeof errorMessage === "string"
          ? errorMessage
          : "Please check your complaint details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFormData({
      title: "",
      category: "",
      description: "",
      location: "",
      priority: "Medium",
    });

    setImage(null);
    setPreview(null);
    setSubmitted(false);
    setSubmittedComplaint(null);
    setError("");
  };

  // Success screen
  if (submitted) {
    return (
      <div className="report-page">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={48} />
          </div>

          <h1>Complaint Submitted!</h1>

          <p>
            Your civic issue has been successfully recorded.
            You can track its progress through My Complaints.
          </p>

          <div className="success-reference">
            <span>COMPLAINT REFERENCE</span>
            <strong>
              {submittedComplaint?.complaint_id}
            </strong>

            <span>COMPLAINT TITLE</span>
            <strong>{submittedComplaint?.title}</strong>

            <span>INITIAL STATUS</span>
            <strong>{submittedComplaint?.status}</strong>
          </div>

          <button className="submit-btn" onClick={resetForm}>
            <FileText size={18} />
            Report Another Issue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page">

      {/* PAGE HEADING */}

      <div className="report-heading">
        <div>
          <div className="report-eyebrow">
            <Sparkles size={15} />
            COMMUNITY ACTION
          </div>

          <h1>Report a Civic Issue</h1>

          <p>
            Help improve your community by reporting problems
            that need attention.
          </p>
        </div>

        <div className="report-heading-icon">
          <FileText size={30} />
        </div>
      </div>

      {/* FORM */}

      <form className="report-form" onSubmit={handleSubmit}>

        <div className="form-section-heading">
          <div className="form-section-icon">
            <FileText size={19} />
          </div>

          <div>
            <h2>Issue Information</h2>
            <p>Provide details about the problem.</p>
          </div>
        </div>

        {/* TITLE */}

        <div className="form-group">
          <label htmlFor="title">
            Complaint Title <span>*</span>
          </label>

          <input
            id="title"
            type="text"
            name="title"
            placeholder="e.g. Large pothole near main road"
            value={formData.title}
            onChange={handleChange}
            minLength={5}
            maxLength={255}
            required
          />
        </div>

        {/* CATEGORY AND PRIORITY */}

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="category">
              Issue Category <span>*</span>
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">
              Priority Level
            </label>

            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

        </div>

        {/* DESCRIPTION */}

        <div className="form-group">
          <label htmlFor="description">
            Detailed Description <span>*</span>
          </label>

          <textarea
            id="description"
            name="description"
            placeholder="Describe the issue, when you noticed it, and how it affects the community..."
            rows="5"
            value={formData.description}
            onChange={handleChange}
            minLength={10}
            required
          />

          <span className="field-hint">
            Include useful details to help authorities understand the issue.
          </span>
        </div>

        {/* LOCATION */}

        <div className="form-group">
          <label htmlFor="location">
            Issue Location <span>*</span>
          </label>

          <div className="input-with-icon">
            <MapPin size={19} />

            <input
              id="location"
              type="text"
              name="location"
              placeholder="Enter area, street, sector or landmark"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* IMAGE UPLOAD */}

        <div className="form-group">
          <label>Upload Evidence</label>

          <label className="upload-area" htmlFor="issue-image">

            {preview ? (
              <div className="image-preview">
                <img
                  src={preview}
                  alt="Complaint evidence preview"
                />

                <button
                  type="button"
                  className="remove-image"
                  onClick={(e) => {
                    e.preventDefault();
                    removeImage();
                  }}
                  aria-label="Remove image"
                >
                  <X size={17} />
                </button>
              </div>
            ) : (
              <>
                <div className="upload-icon">
                  <Upload size={25} />
                </div>

                <h3>Upload an image of the issue</h3>

                <p>Drag an image here or click to browse</p>

                <span>PNG, JPG or JPEG</span>
              </>
            )}

            <input
              id="issue-image"
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImageChange}
              hidden
            />

          </label>
        </div>

        {/* NOTICE */}

        <div className="form-notice">
          <AlertCircle size={19} />

          <p>
            Your complaint details will be saved to the CivicLens
            backend database. Image file storage will be integrated
            separately.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div
            role="alert"
            style={{
              padding: "14px 16px",
              marginTop: "14px",
              borderRadius: "10px",
              background: "rgba(239, 68, 68, 0.12)",
              color: "#f87171",
              border: "1px solid rgba(239, 68, 68, 0.3)",
            }}
          >
            {error}
          </div>
        )}

        {/* ACTIONS */}

        <div className="form-actions">

          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
            disabled={loading}
          >
            Clear Form
          </button>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            <Send size={17} />
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default ReportIssue;