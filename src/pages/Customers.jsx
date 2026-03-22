import { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const customersData = [
  { id: 1, name: "Michael Chen", email: "m.chen@email.com", phone: "(555) 234-5678", type: "Active", totalPurchases: 3, totalSpent: 185400, lastVisit: "Mar 15, 2026", vehicles: ["2025 BMW X5", "2023 BMW 330i"] },
  { id: 2, name: "Sarah Johnson", email: "s.johnson@email.com", phone: "(555) 345-6789", type: "Active", totalPurchases: 2, totalSpent: 112800, lastVisit: "Mar 18, 2026", vehicles: ["2025 Mercedes GLE 350"] },
  { id: 3, name: "David Wilson", email: "d.wilson@email.com", phone: "(555) 456-7890", type: "VIP", totalPurchases: 5, totalSpent: 342000, lastVisit: "Mar 20, 2026", vehicles: ["2025 Porsche Cayenne", "2024 Audi Q7"] },
  { id: 4, name: "Emily Brown", email: "e.brown@email.com", phone: "(555) 567-8901", type: "Active", totalPurchases: 1, totalSpent: 54800, lastVisit: "Mar 12, 2026", vehicles: ["2025 Lexus RX 350h"] },
  { id: 5, name: "James Miller", email: "j.miller@email.com", phone: "(555) 678-9012", type: "Inactive", totalPurchases: 1, totalSpent: 32890, lastVisit: "Dec 05, 2025", vehicles: ["2024 Honda Accord"] },
  { id: 6, name: "Lisa Park", email: "l.park@email.com", phone: "(555) 789-0123", type: "Active", totalPurchases: 2, totalSpent: 98500, lastVisit: "Mar 19, 2026", vehicles: ["2024 Honda CR-V", "2023 Toyota Camry"] },
  { id: 7, name: "Carlos Rivera", email: "c.rivera@email.com", phone: "(555) 890-1234", type: "VIP", totalPurchases: 4, totalSpent: 278900, lastVisit: "Mar 21, 2026", vehicles: ["2025 Tesla Model S", "2024 BMW M4"] },
  { id: 8, name: "Amy Chen", email: "a.chen@email.com", phone: "(555) 901-2345", type: "New", totalPurchases: 0, totalSpent: 0, lastVisit: "Mar 20, 2026", vehicles: [] },
];

const carImages = {
  "bmw x5": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80",
  "bmw 330i": "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=400&q=80",
  "porsche cayenne": "https://images.unsplash.com/photo-1503376713353-f222da2f1437?auto=format&fit=crop&w=400&q=80",
  "tesla model s": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=400&q=80",
  "audi q7": "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=400&q=80",
  "mercedes": "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=400&q=80",
  "lexus": "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&w=400&q=80",
  "honda": "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=400&q=80",
  "bmw m4": "https://images.unsplash.com/photo-1616422285623-1386961f5b05?auto=format&fit=crop&w=400&q=80",
  "toyota": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80",
  "default": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=400&q=80"
};

const getCarImage = (name) => {
  const lowername = name.toLowerCase();
  for (const [key, url] of Object.entries(carImages)) {
    if (lowername.includes(key)) return url;
  }
  return carImages.default;
};

function Customers() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { addToast } = useToast();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setShowAddModal(false);
    addToast("New customer created successfully", "success");
  };

  const filtered = customersData.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "All" || c.type === filterType;
    return matchSearch && matchType;
  });

  const typeBadge = (type) => {
    const m = { VIP: "badge-warning", Active: "badge-success", Inactive: "badge-danger", New: "badge-new" };
    return `badge ${m[type] || "badge-info"}`;
  };

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Customers</h1>
          <p style={{ marginTop: 4 }}>{customersData.length} total customers · {customersData.filter(c => c.type === "VIP").length} VIP</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Customer
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,212,170,0.12)" }}>👥</div>
          <div className="stat-value">{customersData.length}</div>
          <div className="stat-label">Total Customers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(245,158,11,0.12)" }}>⭐</div>
          <div className="stat-value">{customersData.filter(c => c.type === "VIP").length}</div>
          <div className="stat-label">VIP Customers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(102,126,234,0.12)" }}>🛒</div>
          <div className="stat-value">{customersData.reduce((s, c) => s + c.totalPurchases, 0)}</div>
          <div className="stat-label">Total Purchases</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(16,185,129,0.12)" }}>💰</div>
          <div className="stat-value">${(customersData.reduce((s, c) => s + c.totalSpent, 0) / 1000000).toFixed(1)}M</div>
          <div className="stat-label">Lifetime Value</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="filter-bar">
          <div className="search-box" style={{ maxWidth: 320 }}>
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="form-input form-select" style={{ width: 160 }} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="VIP">VIP</option>
            <option value="Active">Active</option>
            <option value="New">New</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Type</th>
              <th>Purchases</th>
              <th>Total Spent</th>
              <th>Last Visit</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar">{c.name.split(" ").map(n => n[0]).join("")}</div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                  </div>
                </td>
                <td>
                  <div style={{ fontSize: "0.85rem" }}>{c.email}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{c.phone}</div>
                </td>
                <td><span className={typeBadge(c.type)}>{c.type}</span></td>
                <td>{c.totalPurchases}</td>
                <td style={{ fontWeight: 600, color: "var(--accent-primary)" }}>${c.totalSpent.toLocaleString()}</td>
                <td style={{ color: "var(--text-muted)" }}>{c.lastVisit}</td>
                <td>
                  <button className="btn-icon" onClick={() => setSelectedCustomer(c)} title="View Details">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && createPortal(
        <div className="modal-overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div className="avatar avatar-lg">{selectedCustomer.name.split(" ").map(n => n[0]).join("")}</div>
                <div>
                  <h3>{selectedCustomer.name}</h3>
                  <span className={typeBadge(selectedCustomer.type)}>{selectedCustomer.type}</span>
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelectedCustomer(null)}>✕</button>
            </div>

            <div className="grid-2" style={{ marginBottom: 20 }}>
              <div className="form-group">
                <label className="form-label">Email</label>
                <div>{selectedCustomer.email}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <div>{selectedCustomer.phone}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Total Purchases</label>
                <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>{selectedCustomer.totalPurchases}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Total Spent</label>
                <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--accent-primary)" }}>${selectedCustomer.totalSpent.toLocaleString()}</div>
              </div>
            </div>

            {selectedCustomer.vehicles.length > 0 && (
              <div>
                <label className="form-label">Owned Vehicles</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                  {selectedCustomer.vehicles.map((v, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-color)" }}>
                      <img 
                        src={getCarImage(v)} 
                        alt={v} 
                        onError={(e) => { e.target.onerror = null; e.target.src = carImages.default; }}
                        style={{ width: 130, height: 80, objectFit: "cover", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }} 
                      />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "1.05rem", color: "var(--text-heading)", marginBottom: 4 }}>{v}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Purchased at Nexgile</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* Add Customer Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Customer</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-input" required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Customer Type</label>
                <select className="form-input">
                  <option>New</option>
                  <option>Active</option>
                  <option>VIP</option>
                </select>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Customer</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default Customers;
