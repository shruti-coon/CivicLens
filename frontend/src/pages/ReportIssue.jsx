import { useState } from "react";
import "./ReportIssue.css";
import {
  Camera,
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
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const complaint = {
      ...formData,
      imageName: image?.name || null,
      id: `CL-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "Pending",
    };

    const existingComplaints = JSON.parse(
      localStorage.getItem("civiclens_complaints") || "[]"
    );

    localStorage.setItem(
      "civiclens_complaints",
      JSON.stringify([...existingComplaints, complaint])
    );

    console.log("New complaint:", complaint);

    setSubmitted(true);
  };

  const resetForm = () => {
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
  };

  if (submitted) {
    return (
      <div className="report-page">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={48} />
          </div>

          <h1>Complaint Submitted!</h1>

          <p>
            Your civic issue has been recorded successfully.
            You can track its progress through My Complaints.
          </p>

          <div className="success-reference">
            <span>COMPLAINT TITLE</span>
            <strong>{formData.title}</strong>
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
            required
          />
        </div>

        {/* CATEGORY */}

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
          <label>
            Upload Evidence
          </label>

          <label className="upload-area" htmlFor="issue-image">

            {preview ? (
              <div className="image-preview">
                <img src={preview} alt="Complaint evidence preview" />

                <button
                  type="button"
                  className="remove-image"
                  onClick={removeImage}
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

                <p>
                  Drag an image here or click to browse
                </p>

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
            Please provide accurate information. Your report will
            initially be stored locally in this prototype.
          </p>
        </div>

        {/* SUBMIT */}

        <div className="form-actions">

          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
          >
            Clear Form
          </button>

          <button type="submit" className="submit-btn">
            <Send size={17} />
            Submit Complaint
          </button>

        </div>

      </form>
    </div>
  );
}

export default ReportIssue;