import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FilePlus2,
  ClipboardList,
  Map,
  Bot,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  ChevronLeft,
  CircleHelp,
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/" },
      { name: "Report Issue", icon: FilePlus2, path: "/report-issue" },
      { name: "My Complaints", icon: ClipboardList, path: "/my-complaints" },
      { name: "Explore Issues", icon: Map, path: "/explore-issues" },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { name: "AI Assistant", icon: Bot, badge: "AI", path: "/ai-assistant" },
      { name: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <ShieldCheck size={25} />
        </div>

        <div className="brand-info">
          <h2>CivicLens</h2>
          <span>SMART CIVIC INTELLIGENCE</span>
        </div>

        <button className="collapse-btn">
          <ChevronLeft size={17} />
        </button>
      </div>

      <div className="sidebar-content">
        <div className="workspace-label">MAIN MENU</div>

        {navigation.map((section) => (
          <div className="nav-section" key={section.title}>
            <p className="nav-heading">{section.title}</p>

            {section.items.map((item) => {
              const Icon = item.icon;

              return item.path ? (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>

                  {item.badge && (
                    <span className="nav-badge">{item.badge}</span>
                  )}
                </NavLink>
              ) : (
                <button className="nav-item" key={item.name} type="button">
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>

                  {item.badge && (
                    <span className="nav-badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <button className="nav-item" type="button">
          <CircleHelp size={19} />
          <span>Help & Support</span>
        </button>

        <button className="nav-item" type="button">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">CL</div>

          <div className="profile-info">
            <h4>Civic Administrator</h4>
            <span>Platform Manager</span>
          </div>

          <div className="online-indicator"></div>
        </div>

        <p className="sidebar-version">CivicLens v1.0.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;