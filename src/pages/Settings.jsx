import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const initialUsers = [
  { id: 1, name: "John Doe", email: "john.doe@nexgile.com", role: "Dealer Admin", status: "Active", lastLogin: "Mar 21, 2026" },
  { id: 2, name: "Sarah Kim", email: "sarah.kim@nexgile.com", role: "Sales Manager", status: "Active", lastLogin: "Mar 21, 2026" },
  { id: 3, name: "Mike Roberts", email: "mike.r@nexgile.com", role: "Sales Advisor", status: "Active", lastLogin: "Mar 20, 2026" },
  { id: 4, name: "James Lee", email: "james.l@nexgile.com", role: "Service Advisor", status: "Active", lastLogin: "Mar 21, 2026" },
  { id: 5, name: "Emily Clark", email: "emily.c@nexgile.com", role: "F&I Manager", status: "Inactive", lastLogin: "Feb 28, 2026" },
  { id: 6, name: "David Park", email: "david.p@nexgile.com", role: "Parts Manager", status: "Active", lastLogin: "Mar 19, 2026" },
];

function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [showAddModal, setShowAddModal] = useState(false);
  const [userList, setUserList] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);
  const { addToast } = useToast();

  const handleAddUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: Date.now(),
      name: document.getElementById("add-name").value,
      email: document.getElementById("add-email").value,
      role: document.getElementById("add-role").value,
      status: "Active",
      lastLogin: "Never",
    };
    setUserList([newUser, ...userList]);
    setShowAddModal(false);
    addToast("New user invited to portal", "success");
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setUserList(prev => prev.map(u => u.id === editingUser.id ? editingUser : u));
    setEditingUser(null);
    addToast(`User ${editingUser.name} updated successfully`, "success");
  };

  const handleReset = (user) => {
    if (window.confirm(`Are you sure you want to send a password reset link to ${user.email}?`)) {
      addToast(`Password reset link sent to ${user.email}`, "success");
    }
  };

  const [settings, setSettings] = useState({
    dealerName: "Nexgile Auto Group",
    dealerAddress: "1250 Automotive Blvd, Suite 100",
    city: "San Francisco",
    state: "CA",
    zip: "94105",
    phone: "(555) 100-2000",
    email: "info@nexgileauto.com",
    taxRate: "8.25",
    darkMode: document.documentElement.getAttribute('data-theme') !== 'light',
    emailNotifications: true,
    smsNotifications: false,
    autoAssignLeads: true,
    maintenanceReminders: true,
  });

  const updateSetting = (key, value) => setSettings(prev => ({ ...prev, [key]: value }));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.darkMode ? 'dark' : 'light');
  }, [settings.darkMode]);

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p style={{ marginTop: 4 }}>Portal configuration & user management</p>
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: 24 }}>
        <button className={`tab-btn${activeTab === "general" ? " active" : ""}`} onClick={() => setActiveTab("general")}>General</button>
        <button className={`tab-btn${activeTab === "notifications" ? " active" : ""}`} onClick={() => setActiveTab("notifications")}>Notifications</button>
        <button className={`tab-btn${activeTab === "users" ? " active" : ""}`} onClick={() => setActiveTab("users")}>User Management</button>
      </div>

      {/* General Settings */}
      {activeTab === "general" && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h3>Dealership Information</h3>
            </div>
            <div className="form-group">
              <label className="form-label">Dealership Name</label>
              <input className="form-input" value={settings.dealerName} onChange={(e) => updateSetting("dealerName", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input className="form-input" value={settings.dealerAddress} onChange={(e) => updateSetting("dealerAddress", e.target.value)} />
            </div>
            <div className="grid-3" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" value={settings.city} onChange={(e) => updateSetting("city", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input className="form-input" value={settings.state} onChange={(e) => updateSetting("state", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">ZIP</label>
                <input className="form-input" value={settings.zip} onChange={(e) => updateSetting("zip", e.target.value)} />
              </div>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={settings.phone} onChange={(e) => updateSetting("phone", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" value={settings.email} onChange={(e) => updateSetting("email", e.target.value)} />
              </div>
            </div>
            <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => addToast("Dealership settings saved successfully!", "success")}>Save Changes</button>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Portal Preferences</h3>
            </div>
            <div className="form-group">
              <label className="form-label">Default Tax Rate (%)</label>
              <input className="form-input" type="number" step="0.01" value={settings.taxRate} onChange={(e) => updateSetting("taxRate", e.target.value)} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--border-color)" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>Dark Mode</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Use dark theme across the portal</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={settings.darkMode} onChange={(e) => updateSetting("darkMode", e.target.checked)} />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--border-color)" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>Auto-Assign Leads</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Automatically assign new leads to available advisors</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={settings.autoAssignLeads} onChange={(e) => updateSetting("autoAssignLeads", e.target.checked)} />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>Maintenance Reminders</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Send automated service reminders to customers</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={settings.maintenanceReminders} onChange={(e) => updateSetting("maintenanceReminders", e.target.checked)} />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Settings */}
      {activeTab === "notifications" && (
        <div className="card" style={{ maxWidth: 600 }}>
          <div className="card-header">
            <h3>Notification Preferences</h3>
          </div>
          {[
            { key: "emailNotifications", label: "Email Notifications", desc: "Receive email alerts for new leads, deals, and service updates" },
            { key: "smsNotifications", label: "SMS Notifications", desc: "Get text message alerts for urgent items" },
            { key: "autoAssignLeads", label: "Lead Assignment Alerts", desc: "Notify when a new lead is assigned to you" },
            { key: "maintenanceReminders", label: "Service Reminders", desc: "Automated service due reminders for customer vehicles" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderBottom: i < 3 ? "1px solid var(--border-color)" : "none" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{item.label}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{item.desc}</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={settings[item.key]} onChange={(e) => updateSetting(item.key, e.target.checked)} />
                <span className="toggle-slider"></span>
              </label>
            </div>
          ))}
        </div>
      )}

      {/* User Management */}
      {activeTab === "users" && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 20 }}>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add User
            </button>
          </div>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {userList.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="avatar-sm avatar">{u.name.split(" ").map(n => n[0] || "U").slice(0, 2).join("")}</div>
                        <span style={{ fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td><span className="badge badge-info">{u.role}</span></td>
                    <td><span className={`badge ${u.status === "Active" ? "badge-success" : "badge-danger"}`}>{u.status}</span></td>
                    <td style={{ color: "var(--text-muted)" }}>{u.lastLogin}</td>
                    <td style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-sm btn-outline" onClick={() => setEditingUser(u)}>Edit</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => handleReset(u)}>Reset</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Add User Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Portal User</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddUser}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input id="add-name" type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input id="add-email" type="email" className="form-input" required />
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Assign Role</label>
                <select id="add-role" className="form-input">
                  <option>Sales Advisor</option>
                  <option>Service Advisor</option>
                  <option>Sales Manager</option>
                  <option>F&I Manager</option>
                  <option>Dealer Admin</option>
                </select>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Send Invite</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Edit User Modal */}
      {editingUser && createPortal(
        <div className="modal-overlay" onClick={() => setEditingUser(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit User</h3>
              <button className="modal-close" onClick={() => setEditingUser(null)}>✕</button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" required value={editingUser.name} onChange={(e) => setEditingUser({...editingUser, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" required value={editingUser.email} onChange={(e) => setEditingUser({...editingUser, email: e.target.value})} />
              </div>
              <div className="grid-2" style={{ gap: 16 }}>
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Role</label>
                  <select className="form-input" value={editingUser.role} onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}>
                    <option>Sales Advisor</option>
                    <option>Service Advisor</option>
                    <option>Sales Manager</option>
                    <option>F&I Manager</option>
                    <option>Parts Manager</option>
                    <option>Dealer Admin</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Status</label>
                  <select className="form-input" value={editingUser.status} onChange={(e) => setEditingUser({...editingUser, status: e.target.value})}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Changes</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setEditingUser(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default Settings;
