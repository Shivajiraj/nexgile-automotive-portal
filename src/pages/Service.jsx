import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const appointments = [
  { id: 1, time: "8:00 AM", bay: 1, vehicle: "2023 Toyota Camry", customer: "John Smith", service: "Oil Change & Filter", duration: 1, status: "Completed", advisor: "Sarah K." },
  { id: 2, time: "9:00 AM", bay: 1, vehicle: "2024 Honda CR-V", customer: "Lisa Park", service: "Brake Pad Replacement", duration: 2, status: "In Progress", advisor: "Mike R." },
  { id: 3, time: "9:00 AM", bay: 2, vehicle: "2022 Ford F-150", customer: "Carlos Rivera", service: "Transmission Flush", duration: 3, status: "In Progress", advisor: "Sarah K." },
  { id: 4, time: "10:00 AM", bay: 3, vehicle: "2025 BMW 330i", customer: "Amy Chen", service: "60K Mile Service", duration: 2, status: "Waiting", advisor: "James L." },
  { id: 5, time: "1:00 PM", bay: 1, vehicle: "2024 Chevrolet Tahoe", customer: "Mark Johnson", service: "Tire Rotation", duration: 1, status: "Scheduled", advisor: "Mike R." },
  { id: 6, time: "2:00 PM", bay: 2, vehicle: "2023 Nissan Altima", customer: "Rachel Kim", service: "A/C Repair", duration: 2, status: "Scheduled", advisor: "James L." },
  { id: 7, time: "3:00 PM", bay: 3, vehicle: "2024 Audi A4", customer: "David Lee", service: "Wheel Alignment", duration: 1, status: "Scheduled", advisor: "Sarah K." },
];

const advisorData = [
  { name: "Sarah K.", active: 3, completed: 12, rating: 4.9, avatar: "SK" },
  { name: "Mike R.", active: 2, completed: 9, rating: 4.7, avatar: "MR" },
  { name: "James L.", active: 2, completed: 8, rating: 4.8, avatar: "JL" },
];

const partsData = [
  { id: 1, part: "Brake Pads (Front)", partNo: "BP-4521-F", stock: 24, minStock: 10, price: 89.99, category: "Brakes" },
  { id: 2, part: "Oil Filter", partNo: "OF-7834", stock: 56, minStock: 20, price: 12.99, category: "Filters" },
  { id: 3, part: "Air Filter", partNo: "AF-2211", stock: 8, minStock: 15, price: 24.99, category: "Filters" },
  { id: 4, part: "Spark Plugs (Set)", partNo: "SP-9045-4", stock: 32, minStock: 12, price: 45.99, category: "Engine" },
  { id: 5, part: "Transmission Fluid", partNo: "TF-3301", stock: 3, minStock: 8, price: 18.99, category: "Fluids" },
  { id: 6, part: "Cabin Air Filter", partNo: "CF-5582", stock: 18, minStock: 10, price: 19.99, category: "Filters" },
  { id: 7, part: "Wiper Blades (Pair)", partNo: "WB-6621", stock: 42, minStock: 15, price: 29.99, category: "Exterior" },
  { id: 8, part: "Battery (12V)", partNo: "BT-1100", stock: 5, minStock: 6, price: 159.99, category: "Electrical" },
];

const statusColor = (s) => {
  const m = { Completed: "badge-success", "In Progress": "badge-warning", Waiting: "badge-info", Scheduled: "badge-new" };
  return `badge ${m[s] || "badge-info"}`;
};

function Service() {
  const [activeTab, setActiveTab] = useState("schedule");
  const [showAddModal, setShowAddModal] = useState(false);
  const { addToast } = useToast();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setShowAddModal(false);
    addToast("New appointment scheduled", "success");
  };

  const bays = [1, 2, 3];

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Service Operations</h1>
          <p style={{ marginTop: 4 }}>{appointments.length} appointments today · {appointments.filter(a => a.status === "In Progress").length} in progress</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Appointment
          </button>
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: 24 }}>
        <button className={`tab-btn${activeTab === "schedule" ? " active" : ""}`} onClick={() => setActiveTab("schedule")}>Workshop Schedule</button>
        <button className={`tab-btn${activeTab === "advisors" ? " active" : ""}`} onClick={() => setActiveTab("advisors")}>Advisor Workload</button>
        <button className={`tab-btn${activeTab === "parts" ? " active" : ""}`} onClick={() => setActiveTab("parts")}>Parts Inventory</button>
      </div>

      {/* Workshop Schedule Grid */}
      {activeTab === "schedule" && (
        <div className="card" style={{ overflow: "auto" }}>
          <div className="card-header">
            <h3>Today's Schedule — {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</h3>
          </div>
          <div className="calendar-grid" style={{ gridTemplateColumns: `100px repeat(${bays.length}, 1fr)` }}>
            <div className="calendar-header-cell">Time</div>
            {bays.map(b => <div className="calendar-header-cell" key={b}>Bay {b}</div>)}
            {timeSlots.map(slot => (
              <React.Fragment key={slot}>
                <div className="calendar-cell" style={{ display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, color: "var(--text-muted)", fontSize: "0.8rem" }}>
                  {slot}
                </div>
                {bays.map(bay => {
                  const appt = appointments.find(a => a.time === slot && a.bay === bay);
                  return (
                    <div className="calendar-cell" key={`${slot}-${bay}`}>
                      {appt && (
                        <div className="calendar-appointment">
                          <div style={{ fontWeight: 600, fontSize: "0.8rem" }}>{appt.vehicle}</div>
                          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{appt.service}</div>
                          <span className={statusColor(appt.status)} style={{ marginTop: 4 }}>{appt.status}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Advisor Workload */}
      {activeTab === "advisors" && (
        <div className="grid-3">
          {advisorData.map((advisor, i) => (
            <div className="card" key={i}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                <div className="avatar avatar-lg">{advisor.avatar}</div>
                <div>
                  <h4>{advisor.name}</h4>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Service Advisor</div>
                </div>
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div style={{ background: "var(--bg-input)", padding: 14, borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--accent-primary)" }}>{advisor.active}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Active Jobs</div>
                </div>
                <div style={{ background: "var(--bg-input)", padding: 14, borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--status-success)" }}>{advisor.completed}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Completed</div>
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Customer Rating</span>
                  <span style={{ fontWeight: 600 }}>⭐ {advisor.rating}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(advisor.rating / 5) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Parts Inventory */}
      {activeTab === "parts" && (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Part Name</th>
                <th>Part No.</th>
                <th>Category</th>
                <th>Stock Level</th>
                <th>Min Stock</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {partsData.map((part) => (
                <tr key={part.id}>
                  <td style={{ fontWeight: 600 }}>{part.part}</td>
                  <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{part.partNo}</td>
                  <td><span className="badge badge-info">{part.category}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {part.stock}
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{
                          width: `${Math.min((part.stock / (part.minStock * 3)) * 100, 100)}%`,
                          background: part.stock <= part.minStock ? "var(--status-danger)" : "var(--accent-gradient)"
                        }} />
                      </div>
                    </div>
                  </td>
                  <td>{part.minStock}</td>
                  <td style={{ fontWeight: 600 }}>${part.price}</td>
                  <td>
                    <span className={`badge ${part.stock <= part.minStock ? "badge-danger" : "badge-success"}`}>
                      {part.stock <= part.minStock ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Appointment Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Appointment</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Vehicle</label>
                <input type="text" className="form-input" placeholder="e.g. 2024 Honda CR-V" required />
              </div>
              <div className="form-group">
                <label className="form-label">Service Required</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input type="date" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <select className="form-input">
                    {timeSlots.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Schedule</button>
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

export default Service;
