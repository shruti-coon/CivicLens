import {
  Search,
  Bell,
  Plus,
  ChevronDown,
  CalendarDays,
  Command,
} from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-divider">/</span>
          <strong>Dashboard</strong>
        </div>

        <p className="topbar-subtitle">
          Monitor civic activity and community development.
        </p>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search anything..."
          />

          <span className="search-shortcut">
            <Command size={12} /> K
          </span>
        </div>

        <button className="date-button">
          <CalendarDays size={17} />
          <span>December 2026</span>
          <ChevronDown size={15} />
        </button>

        <button className="notification-btn">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <button className="quick-report-btn">
          <Plus size={18} />
          <span>New Report</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;