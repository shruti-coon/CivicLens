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
} from "lucide-react";

import "./MyComplaints.css";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadComplaints = () => {
    const saved = JSON.parse(
      localStorage.getItem("civiclens_complaints") || "[]"
    );

    setComplaints(saved.reverse());
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.title?.toLowerCase().includes(search.toLowerCase()) ||
      complaint.location?.toLowerCase().includes(search.toLowerCase()) ||
      complaint.category?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || complaint.status === statusFilter;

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

  return (
    <div className="my-complaints-page">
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

        <button className="refresh-complaints" onClick={loadComplaints}>
          <RefreshCw size={17} />
          Refresh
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
            <p>All your registered civic complaints in one place.</p>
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

        {/* EMPTY STATE */}

        {filteredComplaints.length === 0 ? (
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
          <div className="my-complaints-list">
            {filteredComplaints.map((complaint) => (
              <div className="my-complaint-item" key={complaint.id}>
                <div className="complaint-item-main">
                  <div className="complaint-item-icon">
                    <AlertCircle size={21} />
                  </div>

                  <div className="complaint-item-details">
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

                    <div className="complaint-item-meta">
                      <span>
                        <MapPin size={14} />
                        {complaint.location}
                      </span>

                      <span>
                        <CalendarDays size={14} />
                        {new Date(complaint.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>

                    <p className="complaint-description">
                      {complaint.description}
                    </p>

                    <div className="complaint-item-footer">
                      <span>
                        Reference: <strong>{complaint.id}</strong>
                      </span>

                      <span className={`priority-label ${complaint.priority?.toLowerCase()}`}>
                        {complaint.priority} Priority
                      </span>
                    </div>
                  </div>
                </div>

                <ArrowUpRight className="complaint-open-icon" size={19} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyComplaints;