import { useEffect, useMemo, useState } from "react";

import {
  Search,
  MapPin,
  CalendarDays,
  AlertTriangle,
  Construction,
  Trash2,
  Droplets,
  Lightbulb,
  Waves,
  Building2,
  Filter,
  Map,
  Activity,
  RefreshCw,
} from "lucide-react";

import { complaintAPI } from "../services/api";
import "./ExploreIssues.css";

const demoIssues = [
  {
    id: "CL-DEMO-001",
    title: "Large pothole causing traffic congestion",
    category: "Road Damage / Potholes",
    location: "Sector 14, Gurugram",
    priority: "High",
    status: "In Progress",
    date: "2026-12-07",
    description:
      "A large pothole has developed near the main intersection, creating difficulties for commuters.",
  },
  {
    id: "CL-DEMO-002",
    title: "Garbage accumulation near residential park",
    category: "Garbage & Sanitation",
    location: "Sector 21, Faridabad",
    priority: "Medium",
    status: "Pending",
    date: "2026-12-06",
    description:
      "Waste has not been collected for several days, causing inconvenience to nearby residents.",
  },
  {
    id: "CL-DEMO-003",
    title: "Streetlight not functioning",
    category: "Streetlight / Electricity",
    location: "DLF Phase 2, Gurugram",
    priority: "High",
    status: "Resolved",
    date: "2026-12-05",
    description:
      "Several streetlights along the residential road stopped working, reducing visibility at night.",
  },
  {
    id: "CL-DEMO-004",
    title: "Irregular water supply in residential area",
    category: "Water Supply",
    location: "Sector 15, Faridabad",
    priority: "Critical",
    status: "Pending",
    date: "2026-12-04",
    description:
      "Residents are experiencing irregular water supply and low water pressure.",
  },
  {
    id: "CL-DEMO-005",
    title: "Blocked drainage near market",
    category: "Drainage & Sewage",
    location: "Sector 29, Gurugram",
    priority: "High",
    status: "In Progress",
    date: "2026-12-03",
    description:
      "Blocked drainage is causing water accumulation near the local market.",
  },
  {
    id: "CL-DEMO-006",
    title: "Damaged public footpath",
    category: "Public Infrastructure",
    location: "Sector 16, Faridabad",
    priority: "Low",
    status: "Pending",
    date: "2026-12-02",
    description:
      "A damaged section of the footpath is making pedestrian movement difficult.",
  },
];

const categories = [
  "All Categories",
  "Road Damage / Potholes",
  "Garbage & Sanitation",
  "Water Supply",
  "Streetlight / Electricity",
  "Drainage & Sewage",
  "Public Infrastructure",
  "Other",
];

const categoryIcons = {
  "Road Damage / Potholes": Construction,
  "Garbage & Sanitation": Trash2,
  "Water Supply": Droplets,
  "Streetlight / Electricity": Lightbulb,
  "Drainage & Sewage": Waves,
  "Public Infrastructure": Building2,
};

function ExploreIssues() {
  const [communityIssues, setCommunityIssues] = useState([]);
  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");

  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual complaints from the backend
  const loadIssues = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await complaintAPI.getAll();

      setCommunityIssues(
        data.map((issue) => ({
          ...issue,
          isDemo: false,
        }))
      );
    } catch (err) {
      console.error("Failed to fetch community issues:", err);

      setError(
        "Unable to load live complaints. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);

  // Combine real backend records and clearly labelled demo records
  const allIssues = useMemo(() => {
    const realIssues = communityIssues.map((issue) => ({
      ...issue,
      id: issue.id,
      reference: issue.complaint_id,
      createdAt: issue.created_at,
      isDemo: false,
    }));

    const sampleIssues = demoIssues.map((issue) => ({
      ...issue,
      reference: issue.id,
      createdAt: issue.date,
      isDemo: true,
    }));

    return [...realIssues, ...sampleIssues];
  }, [communityIssues]);

  // Apply filters
  const filteredIssues = allIssues.filter((issue) => {
    const query = search.toLowerCase();

    const matchesSearch =
      issue.title?.toLowerCase().includes(query) ||
      issue.location?.toLowerCase().includes(query) ||
      issue.category?.toLowerCase().includes(query) ||
      issue.reference?.toLowerCase().includes(query);

    const matchesCategory =
      categoryFilter === "All Categories" ||
      issue.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" ||
      issue.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      issue.priority === priorityFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus &&
      matchesPriority
    );
  });

  // Dynamic statistics
  const totalIssues = allIssues.length;

  const pendingCount = allIssues.filter(
    (issue) => issue.status === "Pending"
  ).length;

  const progressCount = allIssues.filter(
    (issue) => issue.status === "In Progress"
  ).length;

  const resolvedCount = allIssues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  const getStatusClass = (status) => {
    if (status === "Resolved") return "resolved";
    if (status === "In Progress") return "in-progress";
    return "pending";
  };

  const getPriorityClass = (priority) => {
    return priority?.toLowerCase() || "medium";
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="explore-page">

      {/* HEADER */}

      <div className="explore-header">
        <div>
          <div className="explore-eyebrow">
            <Activity size={15} />
            COMMUNITY INTELLIGENCE
          </div>

          <h1>Explore Civic Issues</h1>

          <p>
            Discover reported problems and stay informed about
            what's happening in your community.
          </p>
        </div>

        <div className="explore-header-icon">
          <Map size={30} />
        </div>
      </div>

      {/* OVERVIEW */}

      <div className="explore-stats">

        <div className="explore-stat-card">
          <div className="explore-stat-icon purple">
            <Map size={21} />
          </div>

          <div>
            <p>Total Issues</p>
            <h2>{totalIssues}</h2>
          </div>
        </div>

        <div className="explore-stat-card">
          <div className="explore-stat-icon orange">
            <AlertTriangle size={21} />
          </div>

          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="explore-stat-card">
          <div className="explore-stat-icon blue">
            <Activity size={21} />
          </div>

          <div>
            <p>In Progress</p>
            <h2>{progressCount}</h2>
          </div>
        </div>

        <div className="explore-stat-card">
          <div className="explore-stat-icon green">
            <Activity size={21} />
          </div>

          <div>
            <p>Resolved</p>
            <h2>{resolvedCount}</h2>
          </div>
        </div>

      </div>

      {/* DISCOVERY SECTION */}

      <div className="explore-content">

        <div className="explore-content-header">
          <div>
            <h2>Community Reports</h2>

            <p>
              Browse civic issues reported across different locations.
            </p>
          </div>

          <button
            className="refresh-complaints"
            onClick={loadIssues}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* FILTERS */}

        <div className="explore-filters">

          <div className="explore-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search issues, locations or reference ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="explore-filter-select">
            <Filter size={17} />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <select
            className="explore-dropdown"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            className="explore-dropdown"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="explore-empty">
            <RefreshCw size={35} />
            <h3>Loading community reports...</h3>
            <p>Fetching the latest complaints from CivicLens.</p>
          </div>

        ) : error ? (

          <div className="explore-empty">
            <AlertTriangle size={35} />
            <h3>Unable to load reports</h3>
            <p>{error}</p>

            <button
              className="refresh-complaints"
              onClick={loadIssues}
            >
              Try Again
            </button>
          </div>

        ) : filteredIssues.length === 0 ? (

          <div className="explore-empty">
            <Search size={35} />
            <h3>No issues found</h3>
            <p>Try changing your search or filters.</p>
          </div>

        ) : (

          <div className="explore-issues-grid">

            {filteredIssues.map((issue) => {
              const Icon =
                categoryIcons[issue.category] || AlertTriangle;

              return (
                <article
                  className="explore-issue-card"
                  key={`${issue.isDemo ? "demo" : "real"}-${issue.id}`}
                >

                  <div className="issue-card-top">

                    <div className="issue-category-icon">
                      <Icon size={22} />
                    </div>

                    <span
                      className={`issue-priority ${getPriorityClass(
                        issue.priority
                      )}`}
                    >
                      {issue.priority} Priority
                    </span>

                  </div>

                  <div className="issue-card-body">

                    <div className="issue-card-reference">
                      {issue.reference}

                      {issue.isDemo && (
                        <span className="demo-tag">DEMO</span>
                      )}
                    </div>

                    <h3>{issue.title}</h3>

                    <p className="issue-card-description">
                      {issue.description}
                    </p>

                    <div className="issue-card-meta">

                      <span>
                        <MapPin size={15} />
                        {issue.location}
                      </span>

                      <span>
                        <CalendarDays size={15} />
                        {formatDate(issue.createdAt)}
                      </span>

                    </div>

                  </div>

                  <div className="issue-card-footer">

                    <span className="issue-category-name">
                      {issue.category}
                    </span>

                    <span
                      className={`issue-status ${getStatusClass(
                        issue.status
                      )}`}
                    >
                      <span></span>
                      {issue.status}
                    </span>

                  </div>

                </article>
              );
            })}

          </div>

        )}

      </div>

      {/* DISCLAIMER */}

      <div className="explore-disclaimer">
        <AlertTriangle size={16} />

        <span>
          Live complaints are retrieved from the CivicLens backend.
          Demonstration records are separately labelled DEMO and are
          not actual government complaint records.
        </span>
      </div>

    </div>
  );
}

export default ExploreIssues;