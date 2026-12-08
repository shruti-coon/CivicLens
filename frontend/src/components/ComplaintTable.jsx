import {
  ArrowUpRight,
  MoreHorizontal,
  MapPin,
} from "lucide-react";

const complaints = [
  {
    id: "CL-2026-001",
    title: "Road damage / Pothole",
    category: "Road Infrastructure",
    location: "Sector 15, Gurugram",
    date: "08 Dec 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "CL-2026-002",
    title: "Garbage overflow",
    category: "Sanitation",
    location: "Karol Bagh, Delhi",
    date: "07 Dec 2026",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "CL-2026-003",
    title: "Streetlight not working",
    category: "Electricity",
    location: "Sector 21, Noida",
    date: "06 Dec 2026",
    priority: "Low",
    status: "Resolved",
  },
  {
    id: "CL-2026-004",
    title: "Water leakage",
    category: "Water Supply",
    location: "Dwarka, Delhi",
    date: "05 Dec 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "CL-2026-005",
    title: "Blocked drainage",
    category: "Drainage",
    location: "Sector 62, Noida",
    date: "04 Dec 2026",
    priority: "Medium",
    status: "Pending",
  },
];

function ComplaintTable() {
  return (
    <div className="complaint-table-card">

      <div className="table-header">
        <div>
          <h3>Recent Complaints</h3>
          <p>Monitor and manage recently reported civic issues.</p>
        </div>

        <button className="view-all-btn">
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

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
            {complaints.map((complaint) => (
              <tr key={complaint.id}>

                <td>
                  <div className="complaint-info">
                    <strong>{complaint.title}</strong>
                    <span>{complaint.id} · {complaint.category}</span>
                  </div>
                </td>

                <td>
                  <div className="location-info">
                    <MapPin size={15} />
                    {complaint.location}
                  </div>
                </td>

                <td className="date-cell">
                  {complaint.date}
                </td>

                <td>
                  <span className={`priority-badge ${complaint.priority.toLowerCase()}`}>
                    <span className="badge-dot"></span>
                    {complaint.priority}
                  </span>
                </td>

                <td>
                  <span className={`status-badge ${complaint.status.toLowerCase().replace(" ", "-")}`}>
                    {complaint.status}
                  </span>
                </td>

                <td>
                  <button className="table-action">
                    <MoreHorizontal size={19} />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default ComplaintTable;