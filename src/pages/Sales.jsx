import { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const leadsData = [
  { id: 1, name: "Michael Chen", email: "m.chen@email.com", phone: "(555) 234-5678", source: "Website", status: "Hot", advisor: "Sarah K.", vehicle: "2025 BMW X5 xDrive40i", value: 72500, lastContact: "2 hrs ago" },
  { id: 2, name: "Jennifer Davis", email: "j.davis@email.com", phone: "(555) 876-5432", source: "Walk-in", status: "Warm", advisor: "Mike R.", vehicle: "2025 Mercedes GLE 350", value: 68900, lastContact: "Yesterday" },
  { id: 3, name: "Robert Martinez", email: "r.martinez@email.com", phone: "(555) 345-6789", source: "AutoTrader", status: "New", advisor: "Unassigned", vehicle: "2024 Audi Q7 Premium", value: 65200, lastContact: "3 hrs ago" },
  { id: 4, name: "Emily Thompson", email: "e.thompson@email.com", phone: "(555) 456-7890", source: "Referral", status: "Hot", advisor: "Sarah K.", vehicle: "2025 Lexus RX 350h", value: 54800, lastContact: "1 hr ago" },
  { id: 5, name: "Daniel Kim", email: "d.kim@email.com", phone: "(555) 567-8901", source: "Phone", status: "Warm", advisor: "James L.", vehicle: "2025 Tesla Model Y", value: 48990, lastContact: "4 hrs ago" },
  { id: 6, name: "Amanda Wilson", email: "a.wilson@email.com", phone: "(555) 678-9012", source: "Website", status: "Cold", advisor: "Mike R.", vehicle: "2024 Honda Accord Sport", value: 32890, lastContact: "3 days ago" },
  { id: 7, name: "Christopher Lee", email: "c.lee@email.com", phone: "(555) 789-0123", source: "Cars.com", status: "New", advisor: "Unassigned", vehicle: "2025 Toyota RAV4 Prime", value: 44340, lastContact: "5 hrs ago" },
];

const statusBadgeClass = (s) => {
  const m = { Hot: "badge-danger", Warm: "badge-warning", New: "badge-new", Cold: "badge-info" };
  return `badge ${m[s] || "badge-info"}`;
};

function Sales() {
  const [activeTab, setActiveTab] = useState("leads");
  const [search, setSearch] = useState("");
  const [calcMode, setCalcMode] = useState("purchase");
  const [vehiclePrice, setVehiclePrice] = useState(48000);
  const [downPayment, setDownPayment] = useState(10000);
  const [term, setTerm] = useState(60);
  const [rate, setRate] = useState(5.9);
  const [showAddModal, setShowAddModal] = useState(false);
  const { addToast } = useToast();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setShowAddModal(false);
    addToast("New lead added to pipeline", "success");
  };

  const filtered = leadsData.filter((l) =>
    `${l.name} ${l.vehicle} ${l.advisor}`.toLowerCase().includes(search.toLowerCase())
  );

  // Simple loan calc
  const loanAmount = vehiclePrice - downPayment;
  const monthlyRate = rate / 100 / 12;
  const purchasePayment = monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1)
    : loanAmount / term;

  // Simplified lease calc
  const residual = vehiclePrice * 0.55;
  const leaseDepreciation = (vehiclePrice - residual) / 36;
  const leaseFinance = (vehiclePrice + residual) * (rate / 100 / 24);
  const leasePayment = leaseDepreciation + leaseFinance;

  const taxRate = 0.08;
  const monthlyPayment = calcMode === "purchase" ? purchasePayment : leasePayment;
  const totalWithTax = monthlyPayment * (1 + taxRate);

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Sales & Deal Processing</h1>
          <p style={{ marginTop: 4 }}>{leadsData.length} active leads · {leadsData.filter(l => l.status === "Hot").length} hot prospects</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Lead
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 24 }}>
        <button className={`tab-btn${activeTab === "leads" ? " active" : ""}`} onClick={() => setActiveTab("leads")}>Leads Pipeline</button>
        <button className={`tab-btn${activeTab === "desking" ? " active" : ""}`} onClick={() => setActiveTab("desking")}>Deal Desking</button>
        <button className={`tab-btn${activeTab === "fi" ? " active" : ""}`} onClick={() => setActiveTab("fi")}>F&I Products</button>
      </div>

      {/* Leads Table Tab */}
      {activeTab === "leads" && (
        <>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="filter-bar">
              <div className="search-box" style={{ maxWidth: 320 }}>
                <span className="search-icon">🔍</span>
                <input type="text" placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Vehicle Interest</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Assigned Advisor</th>
                  <th>Value</th>
                  <th>Last Contact</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="avatar-sm avatar">{lead.name.split(" ").map(n => n[0]).join("")}</div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{lead.name}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{lead.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{lead.vehicle}</td>
                    <td><span className="badge badge-info">{lead.source}</span></td>
                    <td><span className={statusBadgeClass(lead.status)}>{lead.status}</span></td>
                    <td>{lead.advisor}</td>
                    <td style={{ fontWeight: 600, color: "var(--accent-primary)" }}>${lead.value.toLocaleString()}</td>
                    <td style={{ color: "var(--text-muted)" }}>{lead.lastContact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Deal Desking Tab */}
      {activeTab === "desking" && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h3>Payment Calculator</h3>
            </div>
            <div className="tabs" style={{ marginBottom: 20 }}>
              <button className={`tab-btn${calcMode === "purchase" ? " active" : ""}`} onClick={() => setCalcMode("purchase")}>Purchase</button>
              <button className={`tab-btn${calcMode === "lease" ? " active" : ""}`} onClick={() => setCalcMode("lease")}>Lease</button>
            </div>
            <div className="form-group">
              <label className="form-label">Vehicle Price ($)</label>
              <input className="form-input" type="number" value={vehiclePrice} onChange={(e) => setVehiclePrice(+e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Down Payment ($)</label>
              <input className="form-input" type="number" value={downPayment} onChange={(e) => setDownPayment(+e.target.value)} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Term (months)</label>
                <select className="form-input form-select" value={term} onChange={(e) => setTerm(+e.target.value)}>
                  <option value={24}>24 months</option>
                  <option value={36}>36 months</option>
                  <option value={48}>48 months</option>
                  <option value={60}>60 months</option>
                  <option value={72}>72 months</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">APR (%)</label>
                <input className="form-input" type="number" step="0.1" value={rate} onChange={(e) => setRate(+e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Payment Summary</h3>
              <span className="badge badge-success">{calcMode === "purchase" ? "Purchase" : "Lease"}</span>
            </div>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 8 }}>Estimated Monthly Payment</div>
              <div style={{ fontSize: "2.5rem", fontWeight: 700, color: "var(--accent-primary)" }}>
                ${Math.round(totalWithTax).toLocaleString()}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>per month (incl. tax)</div>
            </div>
            <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: 20 }}>
              {[
                ["Vehicle Price", `$${vehiclePrice.toLocaleString()}`],
                ["Down Payment", `- $${downPayment.toLocaleString()}`],
                [calcMode === "purchase" ? "Loan Amount" : "Net Cap Cost", `$${loanAmount.toLocaleString()}`],
                ["Monthly (pre-tax)", `$${Math.round(monthlyPayment).toLocaleString()}`],
                ["Sales Tax (8%)", `$${Math.round(monthlyPayment * taxRate).toLocaleString()}`],
              ].map(([label, val], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-color)" }}>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>{label}</span>
                  <span style={{ fontWeight: 600, fontSize: "0.875rem" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* F&I Products Tab */}
      {activeTab === "fi" && (
        <div className="grid-3">
          {[
            { name: "Extended Warranty", desc: "Bumper-to-bumper coverage up to 100k miles", price: "$2,495", icon: "🛡️", popular: true },
            { name: "GAP Insurance", desc: "Covers the gap between loan balance and vehicle value", price: "$895", icon: "📋", popular: false },
            { name: "Paint Protection", desc: "Ceramic coating and paint protection film", price: "$1,295", icon: "🎨", popular: true },
            { name: "Tire & Wheel", desc: "Road hazard protection for tires and wheels", price: "$699", icon: "🔧", popular: false },
            { name: "Theft Protection", desc: "Vehicle recovery system and theft deterrent", price: "$499", icon: "🔒", popular: false },
            { name: "Maintenance Plan", desc: "Prepaid scheduled maintenance for 3 years", price: "$1,895", icon: "⚙️", popular: true },
          ].map((product, i) => (
            <div className="card" key={i} style={{ position: "relative" }}>
              {product.popular && <span className="badge badge-success" style={{ position: "absolute", top: 16, right: 16 }}>Popular</span>}
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>{product.icon}</div>
              <h4 style={{ marginBottom: 8 }}>{product.name}</h4>
              <p style={{ fontSize: "0.85rem", marginBottom: 16 }}>{product.desc}</p>
              <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--accent-primary)", marginBottom: 16 }}>{product.price}</div>
              <button className="btn btn-outline" style={{ width: "100%" }} onClick={() => addToast(`${product.name} added to deal`, "success")}>Add to Deal</button>
            </div>
          ))}
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Lead</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Customer Name</label>
                  <input type="text" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Vehicle Interest</label>
                  <input type="text" className="form-input" required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Lead Source</label>
                <select className="form-input">
                  <option>Website</option>
                  <option>Walk-in</option>
                  <option>Phone</option>
                  <option>Referral</option>
                </select>
              </div>
              <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Lead</button>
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

export default Sales;
