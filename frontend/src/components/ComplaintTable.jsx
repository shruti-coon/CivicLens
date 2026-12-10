import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  MoreHorizontal,
  MapPin,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { complaintAPI } from "../services/api";

function ComplaintTable() {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await complaintAPI.getAll();

      const sorted = [...data].sort(
        (a, b) =>
          new Date(b.created_at) - new Date(a.created_at)
      );

      setComplaints(sorted.slice(0, 5));
    } catch (err) {
      console.error("Complaint table error:", err);
      setError("Unable to load recent complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="complaint-table-card">

      {/* Header */}

      <div className="table-header">
        <div>
          <h3>Recent Complaints</h3>
          <p>
            Monitor and manage recently reported civic issues.
          </p>
        </div>

        <button
          className="view-all-btn"
          onClick={() => navigate("/my-complaints")}
        >
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Table */}

      <div className="table-wrapper">
        <table className="complaint-table">

          <thead>
            <tr>
              <th>COMPLAINT</th>
              <th>LOCATION</th>
              <th>DATE REPORTED</th>
              <th>PRIORITY</th>
              <th>STATUS</th>
              <th></th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="6" className="table-message">
                  Loading recent complaints...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="6" className="table-message">
                  <div>
                    <AlertCircle size={17} />
                    {error}
                    <button onClick={fetchComplaints}>
                      <RefreshCw size={14} />
                      Retry
                    </button>
                  </div>
                </td>
              </tr>
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan="6" className="table-message">
                  No complaints have been reported yet.
                </td>
              </tr>
            ) : (
              complaints.map((complaint) => (

                <tr key={complaint.id}>

                  <td>
                    <div className="complaint-info">
                      <strong>{complaint.title}</strong>
                      <span>
                        {complaint.complaint_id} · {complaint.category}
                      </span>
                    </div>
                  </td>

                  <td>
                    <div className="location-info">
                      <MapPin size={15} />
                      {complaint.location}
                    </div>
                  </td>

                  <td className="date-cell">
                    {formatDate(complaint.created_at)}
                  </td>

                  <td>
                    <span
                      className={`priority-badge ${(complaint.priority || "Medium").toLowerCase()}`}
                    >
                      <span className="badge-dot"></span>
                      {complaint.priority || "Medium"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status-badge ${(complaint.status || "Pending").toLowerCase().replace(" ", "-")}`}
                    >
                      {complaint.status || "Pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-action"
                      title={`View ${complaint.complaint_id}`}
                      onClick={() => navigate("/my-complaints")}
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>

                </tr>

              ))
            )}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default ComplaintTable;