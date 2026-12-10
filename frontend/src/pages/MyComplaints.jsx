import { useEffect, useState } from "react";
import {
  ClipboardList,
  Search,
  MapPin,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  FileText,
  Filter,
  ArrowUpRight,
  RefreshCw,
  Brain,
  Building2,
  ShieldAlert,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import { complaintAPI } from "../services/api";
import "./MyComplaints.css";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await complaintAPI.getAll();

      setComplaints(
        [...data].sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        )
      );
    } catch (err) {
      console.error("Failed to load complaints:", err);

      setError(
        "Unable to load complaints. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const filteredComplaints = complaints.filter((complaint) => {
    const query = search.toLowerCase();

    const matchesSearch =
      complaint.title?.toLowerCase().includes(query) ||
      complaint.location?.toLowerCase().includes(query) ||
      complaint.category?.toLowerCase().includes(query) ||
      complaint.complaint_id?.toLowerCase().includes(query) ||
      complaint.department?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" ||
      complaint.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      label: "Total Reports",
      value: complaints.length,
      icon: ClipboardList,
      color: "purple",
    },
    {
      label: "Pending",
      value: complaints.filter((c) => c.status === "Pending").length,
      icon: Clock3,
      color: "orange",
    },
    {
      label: "In Progress",
      value: complaints.filter((c) => c.status === "In Progress").length,
      icon: RefreshCw,
      color: "blue",
    },
    {
      label: "Resolved",
      value: complaints.filter((c) => c.status === "Resolved").length,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  const getStatusClass = (status) => {
    if (status === "Resolved") return "resolved";
    if (status === "In Progress") return "in-progress";
    return "pending";
  };

  const getPriorityClass = (priority) => {
    return priority?.toLowerCase() || "medium";
  };

  return (
    <div className="my-complaints-page">

      {/* PAGE HEADING */}

      <div className="my-complaints-heading">
        <div>
          <span className="complaints-eyebrow">
            <ClipboardList size={15} />
            CITIZEN WORKSPACE
          </span>

          <h1>My Complaints</h1>

          <p>
            Track your submitted civic issues and monitor their progress.
          </p>
        </div>

        <button
          className="refresh-complaints"
          onClick={loadComplaints}
          disabled={loading}
        >
          <RefreshCw
            size={17}
            className={loading ? "refresh-spinning" : ""}
          />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* STATISTICS */}

      <div className="my-complaints-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="my-complaint-stat" key={stat.label}>
              <div className={`my-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* COMPLAINT LIST */}

      <div className="complaints-list-card">

        <div className="complaints-list-header">
          <div>
            <h2>Submitted Reports</h2>
            <p>
              All your registered civic complaints in one place.
            </p>
          </div>

          <span className="complaint-count">
            {filteredComplaints.length} Reports
          </span>
        </div>

        {/* SEARCH AND FILTER */}

        <div className="complaints-toolbar">

          <div className="complaints-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by title, category or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="complaints-filter">
            <Filter size={17} />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

        </div>

        {/* LOADING */}

        {loading ? (
          <div className="complaints-empty">
            <div className="empty-icon">
              <RefreshCw size={32} />
            </div>

            <h3>Loading your complaints...</h3>
            <p>Fetching the latest records from CivicLens.</p>
          </div>

        ) : error ? (

          <div className="complaints-empty">
            <div className="empty-icon">
              <AlertCircle size={32} />
            </div>

            <h3>Something went wrong</h3>
            <p>{error}</p>

            <button
              className="refresh-complaints"
              onClick={loadComplaints}
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>

        ) : filteredComplaints.length === 0 ? (

          <div className="complaints-empty">
            <div className="empty-icon">
              {complaints.length === 0 ? (
                <FileText size={32} />
              ) : (
                <Search size={32} />
              )}
            </div>

            <h3>
              {complaints.length === 0
                ? "No complaints submitted yet"
                : "No matching complaints found"}
            </h3>

            <p>
              {complaints.length === 0
                ? "Your submitted civic reports will appear here."
                : "Try changing your search or status filter."}
            </p>
          </div>

        ) : (

          /* COMPLAINT CARDS */

          <div className="my-complaints-list">

            {filteredComplaints.map((complaint) => (

              <div
                className={`my-complaint-item ${
                  complaint.priority === "Critical"
                    ? "critical-complaint"
                    : ""
                }`}
                key={complaint.id}
              >

                <div className="complaint-item-main">

                  <div className="complaint-item-icon">
                    <AlertCircle size={21} />
                  </div>

                  <div className="complaint-item-details">

                    {/* TITLE AND STATUS */}

                    <div className="complaint-item-title-row">
                      <h3>{complaint.title}</h3>

                      <span
                        className={`my-status-badge ${getStatusClass(
                          complaint.status
                        )}`}
                      >
                        <span></span>
                        {complaint.status}
                      </span>
                    </div>

                    <p className="complaint-category">
                      {complaint.category}
                    </p>

                    {/* META INFORMATION */}

                    <div className="complaint-item-meta">

                      <span>
                        <MapPin size={14} />
                        {complaint.location}
                      </span>

                      <span>
                        <CalendarDays size={14} />
                        {new Date(
                          complaint.created_at
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>

                    </div>

                    <p className="complaint-description">
                      {complaint.description}
                    </p>

                    {/* REFERENCE AND PRIORITY */}

                    <div className="complaint-item-footer">

                      <span>
                        Reference:{" "}
                        <strong>{complaint.complaint_id}</strong>
                      </span>

                      <span
                        className={`priority-label ${getPriorityClass(
                          complaint.priority
                        )}`}
                      >
                        {complaint.priority} Priority
                      </span>

                    </div>

                    {/* AI ANALYSIS */}

                    <div className="complaint-ai-panel">

                      <div className="ai-panel-heading">
                        <div className="ai-heading-icon">
                          <Brain size={19} />
                        </div>

                        <div>
                          <h4>CivicLens AI Analysis</h4>
                          <span>
                            Automated complaint assessment
                          </span>
                        </div>

                        <Sparkles
                          size={17}
                          className="ai-sparkle"
                        />
                      </div>

                      <div className="ai-analysis-grid">

                        <div className="ai-detail">
                          <span className="ai-detail-label">
                            <Building2 size={14} />
                            Assigned Department
                          </span>

                          <strong>
                            {complaint.department || "Not assigned"}
                          </strong>
                        </div>

                        <div className="ai-detail">
                          <span className="ai-detail-label">
                            <ShieldAlert size={14} />
                            Detected Priority
                          </span>

                          <strong
                            className={`ai-priority ${getPriorityClass(
                              complaint.priority
                            )}`}
                          >
                            {complaint.priority || "Not assessed"}
                          </strong>
                        </div>

                        <div className="ai-detail">
                          <span className="ai-detail-label">
                            <CheckCircle2 size={14} />
                            Classification Confidence
                          </span>

                          <strong>
                            {complaint.classification_confidence || "Not available"}
                          </strong>
                        </div>

                      </div>

                      {complaint.priority_reason && (
                        <div className="ai-explanation">
                          <span>
                            <AlertCircle size={15} />
                            Why this priority?
                          </span>

                          <p>{complaint.priority_reason}</p>
                        </div>
                      )}

                      {complaint.recommended_action && (
                        <div className="ai-recommendation">
                          <span>
                            <Lightbulb size={16} />
                            Recommended Action
                          </span>

                          <p>{complaint.recommended_action}</p>
                        </div>
                      )}

                    </div>

                  </div>
                </div>

                <ArrowUpRight
                  className="complaint-open-icon"
                  size={19}
                />

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyComplaints;