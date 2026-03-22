import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const pageTitles = {
  "/": "Dashboard",
  "/inventory": "Vehicle Inventory",
  "/sales": "Sales & Deals",
  "/service": "Service Operations",
  "/analytics": "Analytics",
  "/customers": "Customers",
  "/finance": "Finance & Insurance",
  "/settings": "Settings",
};

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Lead Assigned",
      message: "Michael Chen is interested in the 2025 BMW X5. Follow up immediately.",
      time: "10 minutes ago",
      icon: "✓",
      iconBg: "rgba(16,185,129,0.1)",
      iconColor: "var(--status-success)"
    },
    {
      id: 2,
      title: "Low Inventory Alert",
      message: "Honda Accord Sport stock is below minimum threshold (only 2 left).",
      time: "2 hours ago",
      icon: "!",
      iconBg: "rgba(245,158,11,0.1)",
      iconColor: "var(--status-warning)"
    },
    {
      id: 3,
      title: "Deal Approved",
      message: "Finance application for Sarah Johnson has been approved by Chase Auto.",
      time: "Yesterday",
      icon: "$",
      iconBg: "rgba(102,126,234,0.1)",
      iconColor: "var(--accent-primary)"
    }
  ]);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const title = pageTitles[location.pathname] || "Dashboard";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name) => {
    if (!name) return "US";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2 className="navbar-title">{title}</h2>
        <span className="navbar-breadcrumb">Home / {title}</span>
      </div>

      <div className="navbar-right">
        {/* Search */}
        <div className="navbar-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Search vehicles, deals, customers..." />
        </div>

        {/* Notification Bell */}
        <div style={{ position: "relative" }}>
          <button 
            className="navbar-notification" 
            title="Notifications"
            onClick={() => setNotifOpen(!notifOpen)}
            onBlur={() => setTimeout(() => setNotifOpen(false), 150)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {notifications.length > 0 && <span className="notification-badge">{notifications.length}</span>}
          </button>

          {notifOpen && (
            <div className="user-dropdown" style={{ right: -10, minWidth: 320, padding: 0 }}>
              <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border-color)", fontWeight: 600, color: "var(--text-heading)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>Notifications</span>
                {notifications.length > 0 && <span className="badge badge-new" style={{ fontSize: "0.7rem", padding: "2px 6px" }}>{notifications.length} New</span>}
              </div>
              <div style={{ maxHeight: 340, overflowY: "auto" }}>
                {notifications.length > 0 ? notifications.map(notif => (
                  <div key={notif.id} className="dropdown-item" style={{ alignItems: "flex-start", padding: "14px 16px", borderBottom: "1px solid var(--border-light)", borderRadius: 0 }}>
                    <div style={{ background: notif.iconBg, color: notif.iconColor, padding: "6px 8px", borderRadius: "50%", marginRight: 12, display: "flex", alignItems: "center", justifyContent: "center", minWidth: 28, fontWeight: "bold" }}>
                      {notif.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>{notif.title}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 4, lineHeight: 1.4, whiteSpace: "normal" }}>{notif.message}</div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginTop: 6 }}>{notif.time}</div>
                    </div>
                  </div>
                )) : (
                  <div style={{ padding: "40px 16px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    <div style={{ fontSize: "2rem", marginBottom: 12 }}>🎉</div>
                    You're all caught up!
                  </div>
                )}
              </div>
              {notifications.length > 0 && (
                <div 
                  style={{ width: "100%", padding: 12, background: "var(--bg-card)", borderTop: "1px solid var(--border-color)", borderBottomLeftRadius: 8, borderBottomRightRadius: 8, textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => e.target.style.background = 'var(--bg-input)'}
                  onMouseLeave={(e) => e.target.style.background = 'var(--bg-card)'}
                  onClick={() => setNotifications([])}
                >
                  <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.85rem" }}>Mark all as read</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Avatar Dropdown */}
        <div
          className="navbar-user"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
          tabIndex={0}
        >
          <div className="avatar">{getInitials(user?.name)}</div>
          <div className="user-info">
            <span className="user-name">{user?.name || "User"}</span>
            <span className="user-role">{user?.role === "admin" ? "Dealer Admin" : "Sales Associate"}</span>
          </div>

          {dropdownOpen && (
            <div className="user-dropdown">
              <button className="dropdown-item" onClick={() => navigate("/settings")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                My Profile
              </button>
              <button className="dropdown-item" onClick={() => navigate("/settings")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                Settings
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item" onClick={handleLogout}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;