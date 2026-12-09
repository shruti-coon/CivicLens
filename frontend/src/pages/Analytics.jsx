import {
  Activity,
  TrendingUp,
  TrendingDown,
  ClipboardList,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  ArrowUpRight,
  MapPin,
  BarChart3,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import "./Analytics.css";

const trendData = [
  { month: "Jul", reported: 180, resolved: 140 },
  { month: "Aug", reported: 220, resolved: 175 },
  { month: "Sep", reported: 195, resolved: 185 },
  { month: "Oct", reported: 280, resolved: 220 },
  { month: "Nov", reported: 250, resolved: 230 },
  { month: "Dec", reported: 320, resolved: 270 },
];

const categoryData = [
  { name: "Road Damage", value: 32, color: "#9b83ff" },
  { name: "Garbage", value: 24, color: "#45b8a5" },
  { name: "Water Supply", value: 18, color: "#55a8f5" },
  { name: "Streetlights", value: 14, color: "#f5b85c" },
  { name: "Drainage", value: 12, color: "#ec7f9a" },
];

const priorityData = [
  { priority: "Critical", count: 45 },
  { priority: "High", count: 120 },
  { priority: "Medium", count: 185 },
  { priority: "Low", count: 78 },
];

const locationData = [
  { location: "Sector 14", issues: 85 },
  { location: "Sector 21", issues: 72 },
  { location: "Sector 29", issues: 64 },
  { location: "Sector 15", issues: 58 },
  { location: "Sector 16", issues: 42 },
];

const departmentData = [
  { name: "Public Works", assigned: 180, resolved: 142 },
  { name: "Sanitation", assigned: 145, resolved: 126 },
  { name: "Water Dept.", assigned: 110, resolved: 84 },
  { name: "Electricity", assigned: 95, resolved: 78 },
];

const tooltipStyle = {
  backgroundColor: "#172237",
  border: "1px solid #35435c",
  borderRadius: "10px",
  color: "#f1f5f9",
};

function Analytics() {
  return (
    <div className="analytics-page">

      {/* HEADER */}

      <div className="analytics-header">
        <div>
          <div className="analytics-eyebrow">
            <Activity size={15} />
            CIVIC INTELLIGENCE
          </div>

          <h1>Analytics & Insights</h1>

          <p>
            Monitor civic performance, identify patterns and
            understand community needs.
          </p>
        </div>

        <div className="analytics-period">
          <span>Reporting Period</span>
          <strong>July – December 2026</strong>
        </div>
      </div>

      {/* KPI CARDS */}

      <div className="analytics-stats">

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Total Complaints</span>
            <div className="analytics-stat-icon purple">
              <ClipboardList size={20} />
            </div>
          </div>

          <h2>2,480</h2>

          <div className="analytics-stat-growth positive">
            <TrendingUp size={14} />
            12.8% <span>vs previous period</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Resolved Complaints</span>
            <div className="analytics-stat-icon green">
              <CheckCircle2 size={20} />
            </div>
          </div>

          <h2>1,840</h2>

          <div className="analytics-stat-growth positive">
            <TrendingUp size={14} />
            8.4% <span>vs previous period</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Pending Complaints</span>
            <div className="analytics-stat-icon orange">
              <Clock3 size={20} />
            </div>
          </div>

          <h2>428</h2>

          <div className="analytics-stat-growth negative">
            <TrendingDown size={14} />
            4.2% <span>vs previous period</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Resolution Rate</span>
            <div className="analytics-stat-icon blue">
              <TrendingUp size={20} />
            </div>
          </div>

          <h2>74.2%</h2>

          <div className="analytics-stat-growth positive">
            <TrendingUp size={14} />
            6.5% <span>vs previous period</span>
          </div>
        </div>

      </div>

      {/* MAIN CHARTS */}

      <div className="analytics-main-grid">

        {/* TREND CHART */}

        <div className="analytics-card analytics-trend-card">

          <div className="analytics-card-header">
            <div>
              <h3>Complaint Trends</h3>
              <p>Reported vs resolved complaints over time</p>
            </div>

            <span className="analytics-chart-badge">
              <Activity size={14} />
              6 Months
            </span>
          </div>

          <div className="analytics-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient
                    id="reportedGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#9878ff"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="#9878ff"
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
                      offset="5%"
                      stopColor="#45b8a5"
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor="#45b8a5"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#28364d"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  stroke="#8290a8"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  stroke="#8290a8"
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip contentStyle={tooltipStyle} />

                <Legend />

                <Area
                  type="monotone"
                  dataKey="reported"
                  name="Reported"
                  stroke="#9878ff"
                  strokeWidth={3}
                  fill="url(#reportedGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="#45b8a5"
                  strokeWidth={3}
                  fill="url(#resolvedGradient)"
                />

              </AreaChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* CATEGORY CHART */}

        <div className="analytics-card">

          <div className="analytics-card-header">
            <div>
              <h3>Issues by Category</h3>
              <p>Distribution of reported issues</p>
            </div>
          </div>

          <div className="analytics-pie-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={95}
                  paddingAngle={4}
                  stroke="none"
                >
                  {categoryData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="analytics-category-legend">
            {categoryData.map((item) => (
              <div className="analytics-legend-item" key={item.name}>
                <span>
                  <i style={{ background: item.color }}></i>
                  {item.name}
                </span>

                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* SECONDARY CHARTS */}

      <div className="analytics-secondary-grid">

        {/* PRIORITY */}

        <div className="analytics-card">

          <div className="analytics-card-header">
            <div>
              <h3>Issues by Priority</h3>
              <p>Urgency distribution</p>
            </div>
          </div>

          <div className="analytics-chart analytics-small-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={priorityData}
                layout="vertical"
                margin={{ left: 8, right: 15 }}
              >
                <CartesianGrid
                  stroke="#28364d"
                  strokeDasharray="4 4"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  stroke="#8290a8"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="priority"
                  stroke="#aebbd0"
                  tickLine={false}
                  axisLine={false}
                  width={65}
                />

                <Tooltip contentStyle={tooltipStyle} />

                <Bar
                  dataKey="count"
                  name="Complaints"
                  radius={[0, 6, 6, 0]}
                  barSize={19}
                >
                  {priorityData.map((entry, index) => (
                    <Cell
                      key={entry.priority}
                      fill={[
                        "#ec6b78",
                        "#f59e62",
                        "#e9bd62",
                        "#45b8a5",
                      ][index]}
                    />
                  ))}
                </Bar>

              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* LOCATIONS */}

        <div className="analytics-card">

          <div className="analytics-card-header">
            <div>
              <h3>Top Issue Locations</h3>
              <p>Areas with the highest complaint volume</p>
            </div>

            <MapPin size={18} color="#a78bfa" />
          </div>

          <div className="analytics-location-list">
            {locationData.map((item, index) => (
              <div className="analytics-location-item" key={item.location}>

                <div className="location-rank">
                  0{index + 1}
                </div>

                <div className="location-details">
                  <div className="location-label">
                    <strong>{item.location}</strong>
                    <span>{item.issues} issues</span>
                  </div>

                  <div className="location-progress">
                    <span
                      style={{
                        width: `${(item.issues / 85) * 100}%`,
                      }}
                    ></span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* DEPARTMENT PERFORMANCE */}

      <div className="analytics-card analytics-department-card">

        <div className="analytics-card-header">
          <div>
            <h3>Department Performance</h3>
            <p>Assigned and resolved complaints by department</p>
          </div>

          <BarChart3 size={19} color="#a78bfa" />
        </div>

        <div className="analytics-chart analytics-department-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData}>
              <CartesianGrid
                stroke="#28364d"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                stroke="#8290a8"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#8290a8"
                tickLine={false}
                axisLine={false}
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Legend />

              <Bar
                dataKey="assigned"
                name="Assigned"
                fill="#8b72f5"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="resolved"
                name="Resolved"
                fill="#45b8a5"
                radius={[5, 5, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* FOOTER NOTICE */}

      <div className="analytics-notice">
        <AlertTriangle size={16} />

        <span>
          Demonstration analytics: all figures and department
          performance metrics are sample data, not verified
          government statistics.
        </span>
      </div>

    </div>
  );
}

export default Analytics;