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

const statistics = [
  {
    title: "Total Complaints",
    value: "2,480",
    change: "+12.5%",
    description: "Compared to last month",
    icon: FileText,
    color: "blue",
    trend: "up",
  },
  {
    title: "Resolved Issues",
    value: "1,840",
    change: "+18.2%",
    description: "Compared to last month",
    icon: CheckCircle2,
    color: "green",
    trend: "up",
  },
  {
    title: "Pending Complaints",
    value: "428",
    change: "-8.4%",
    description: "Compared to last month",
    icon: Clock3,
    color: "orange",
    trend: "down",
  },
  {
    title: "Resolution Rate",
    value: "74.2%",
    change: "+6.8%",
    description: "Compared to last month",
    icon: TrendingUp,
    color: "purple",
    trend: "up",
  },
];

const chartData = [
  { day: "Mon", reported: 45, resolved: 32 },
  { day: "Tue", reported: 65, resolved: 48 },
  { day: "Wed", reported: 52, resolved: 41 },
  { day: "Thu", reported: 85, resolved: 62 },
  { day: "Fri", reported: 72, resolved: 58 },
  { day: "Sat", reported: 95, resolved: 75 },
  { day: "Sun", reported: 68, resolved: 60 },
];

function Dashboard() {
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
          <span>Tuesday, December 8, 2026</span>
        </div>
      </section>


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
              <p>Weekly complaint reporting and resolution trends</p>
            </div>

            <button className="chart-filter">
              This Week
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
              Resolved Issues
            </span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 15, right: 10, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="reportedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>

                  <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22C55E" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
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
                  stroke="#818CF8"
                  strokeWidth={3}
                  fill="url(#reportedGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="resolved"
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

            <h4>Road infrastructure needs attention.</h4>

            <p>
              More road damage complaints have been reported
              this week compared to other categories.
            </p>
          </div>

          <div className="ai-insight-stat">
            <div>
              <span>Road-related complaints</span>
              <strong>38%</strong>
            </div>

            <div className="insight-progress">
              <div style={{ width: "38%" }}></div>
            </div>
          </div>

          <div className="ai-insight-footer">
            <AlertTriangle size={17} />

            <p>
              Review high-priority road complaints for possible action.
            </p>
          </div>

          <button className="ai-insight-btn">
            Explore AI Insights
            <ArrowUpRight size={16} />
          </button>

        </div>

      </section>


      {/* Complaint Table */}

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