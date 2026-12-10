import { useEffect, useMemo, useState } from "react";

import {
  FileText,
  CheckCircle2,
  Clock3,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Activity,
  MapPin,
  AlertTriangle,
  CalendarDays,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import StatCard from "../components/StatCard";
import ComplaintTable from "../components/ComplaintTable";
import { complaintAPI } from "../services/api";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await complaintAPI.getAll();
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Dashboard API error:", err);
      setError("Unable to load dashboard data. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Live statistics
  const total = complaints.length;

  const resolved = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const pending = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const inProgress = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolutionRate =
    total > 0 ? ((resolved / total) * 100).toFixed(1) : "0.0";

  const statistics = [
    {
      title: "Total Complaints",
      value: loading ? "..." : total.toLocaleString(),
      change: "LIVE",
      description: "Records in database",
      icon: FileText,
      color: "blue",
      trend: "up",
    },
    {
      title: "Resolved Issues",
      value: loading ? "..." : resolved.toLocaleString(),
      change: "LIVE",
      description: "Successfully resolved",
      icon: CheckCircle2,
      color: "green",
      trend: "up",
    },
    {
      title: "Pending Complaints",
      value: loading ? "..." : pending.toLocaleString(),
      change: "LIVE",
      description: `${inProgress} currently in progress`,
      icon: Clock3,
      color: "orange",
      trend: "down",
    },
    {
      title: "Resolution Rate",
      value: loading ? "..." : `${resolutionRate}%`,
      change: "LIVE",
      description: "Resolved / Total complaints",
      icon: TrendingUp,
      color: "purple",
      trend: "up",
    },
  ];

  // Weekly activity from actual complaint records
  const chartData = useMemo(() => {
    const today = new Date();

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));

      const dateKey = date.toDateString();

      const dailyComplaints = complaints.filter((complaint) => {
        if (!complaint.created_at) return false;

        return (
          new Date(complaint.created_at).toDateString() === dateKey
        );
      });

      return {
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        reported: dailyComplaints.length,
        resolved: dailyComplaints.filter(
          (item) => item.status === "Resolved"
        ).length,
      };
    });
  }, [complaints]);

  // Dynamic category insights
  const categoryInsights = useMemo(() => {
    const counts = {};

    complaints.forEach((complaint) => {
      const category = complaint.category || "Other";
      counts[category] = (counts[category] || 0) + 1;
    });

    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [complaints]);

  const topCategory = categoryInsights[0];
  const categoryPercentage =
    total > 0 && topCategory
      ? Math.round((topCategory[1] / total) * 100)
      : 0;

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="dashboard">

      {/* Welcome Section */}

      <section className="welcome-section">
        <div>
          <div className="welcome-tag">
            <Sparkles size={15} />
            CIVIC INTELLIGENCE OVERVIEW
          </div>

          <h1>
            Good evening, <span>Administrator.</span>
          </h1>

          <p>
            Here's what's happening across your civic community today.
          </p>
        </div>

        <div className="welcome-date">
          <CalendarDays size={18} />
          <span>{formattedDate}</span>
        </div>
      </section>

      {/* API Error */}

      {error && (
        <div className="dashboard-error">
          <AlertTriangle size={18} />
          <span>{error}</span>

          <button onClick={fetchComplaints}>
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}

      <section className="stats-grid">
        {statistics.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      {/* Analytics and AI Insights */}

      <section className="analytics-grid">

        <div className="analytics-card">

          <div className="section-header">
            <div>
              <h3>Complaint Activity</h3>
              <p>
                Live complaint records from the last seven days
              </p>
            </div>

            <button className="chart-filter">
              Last 7 Days
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot reported"></i>
              Reported Issues
            </span>

            <span>
              <i className="legend-dot resolved"></i>
              Currently Resolved
            </span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 15, right: 10, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="reportedGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#6366F1"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor="#6366F1"
                      stopOpacity={0}
                    />
                  </linearGradient>

                  <linearGradient
                    id="resolvedGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#22C55E"
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor="#22C55E"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#252D40"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  stroke="#8993A8"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  stroke="#8993A8"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                  allowDecimals={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#151D30",
                    border: "1px solid #303B55",
                    borderRadius: "12px",
                    color: "#FFFFFF",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="reported"
                  name="Reported"
                  stroke="#818CF8"
                  strokeWidth={3}
                  fill="url(#reportedGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Currently resolved"
                  stroke="#22C55E"
                  strokeWidth={3}
                  fill="url(#resolvedGradient)"
                />

              </AreaChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* AI Insights */}

        <div className="ai-insights-card">

          <div className="ai-insights-header">
            <div className="ai-icon">
              <Sparkles size={21} />
            </div>

            <div>
              <h3>AI Insights</h3>
              <span>INTELLIGENCE ENGINE</span>
            </div>

            <span className="live-indicator"></span>
          </div>

          <div className="ai-insight-main">
            <span className="insight-label">
              <Activity size={14} />
              DETECTED PATTERN
            </span>

            <h4>
              {topCategory
                ? `${topCategory[0]} needs attention.`
                : "Waiting for complaint data."}
            </h4>

            <p>
              {topCategory
                ? `${topCategory[0]} is currently the most frequently reported category in your complaint database.`
                : "Once citizens submit complaints, CivicLens will identify recurring civic issues here."}
            </p>
          </div>

          <div className="ai-insight-stat">
            <div>
              <span>Top complaint category</span>
              <strong>{loading ? "..." : `${categoryPercentage}%`}</strong>
            </div>

            <div className="insight-progress">
              <div
                style={{
                  width: `${categoryPercentage}%`,
                }}
              ></div>
            </div>
          </div>

          <div className="ai-insight-footer">
            <AlertTriangle size={17} />

            <p>
              {pending + inProgress > 0
                ? `${pending + inProgress} complaints still require attention.`
                : "No unresolved complaints currently recorded."}
            </p>
          </div>

          <button
            className="ai-insight-btn"
            onClick={() => {
              window.location.href = "/ai-assistant";
            }}
          >
            Explore AI Insights
            <ArrowUpRight size={16} />
          </button>

        </div>

      </section>

      {/* Recent Complaints */}

      <section className="recent-section">
        <ComplaintTable />
      </section>

      {/* Bottom Information */}

      <section className="dashboard-footer">
        <div>
          <MapPin size={16} />
          CivicLens Intelligence Platform
        </div>

        <span>
          Designed for smarter communities.
        </span>
      </section>

    </div>
  );
}

export default Dashboard;