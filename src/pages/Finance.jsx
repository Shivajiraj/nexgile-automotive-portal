import { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const fiProducts = [
  { id: 1, name: "Platinum Extended Warranty", description: "Comprehensive bumper-to-bumper coverage for up to 100,000 miles or 7 years", price: "$2,495", cost: "$680", margin: "72.7%", popularity: 85 },
  { id: 2, name: "GAP Insurance", description: "Covers the difference between loan balance and actual cash value in total loss", price: "$895", cost: "$195", margin: "78.2%", popularity: 92 },
  { id: 3, name: "Ceramic Paint Protection", description: "Professional-grade ceramic coating with 5-year protection guarantee", price: "$1,295", cost: "$320", margin: "75.3%", popularity: 68 },
  { id: 4, name: "Tire & Wheel Protection", description: "Covers repair or replacement due to road hazards, potholes, and debris", price: "$699", cost: "$180", margin: "74.2%", popularity: 58 },
  { id: 5, name: "Prepaid Maintenance Plan", description: "3-year / 36,000-mile factory-scheduled maintenance coverage", price: "$1,895", cost: "$520", margin: "72.6%", popularity: 74 },
  { id: 6, name: "Theft Deterrent Package", description: "VIN etching, GPS recovery system, and anti-theft device", price: "$499", cost: "$95", margin: "81.0%", popularity: 45 },
  { id: 7, name: "Key Replacement Program", description: "Covers lost, stolen, or damaged smart keys — up to 2 replacements", price: "$399", cost: "$60", margin: "85.0%", popularity: 62 },
  { id: 8, name: "Windshield Protection", description: "Repair or replacement of damaged windshield with no deductible", price: "$349", cost: "$75", margin: "78.5%", popularity: 40 },
];

const creditApps = [
  { id: 1, customer: "Michael Chen", vehicle: "2025 BMW X5", amount: "$68,500", score: 780, status: "Approved", lender: "Chase Auto", rate: "4.9%", date: "Mar 20, 2026" },
  { id: 2, customer: "Emily Brown", vehicle: "2025 Lexus RX", amount: "$52,800", score: 720, status: "Pending", lender: "Capital One", rate: "5.4%", date: "Mar 21, 2026" },
  { id: 3, customer: "Daniel Kim", vehicle: "2025 Tesla Model Y", amount: "$46,990", score: 695, status: "Pending", lender: "Ally Financial", rate: "6.2%", date: "Mar 21, 2026" },
  { id: 4, customer: "Amanda Wilson", vehicle: "2024 Honda Accord", amount: "$30,890", score: 740, status: "Approved", lender: "Honda Financial", rate: "3.9%", date: "Mar 19, 2026" },
  { id: 5, customer: "Christopher Lee", vehicle: "2025 RAV4 Prime", amount: "$42,340", score: 650, status: "Declined", lender: "Toyota Financial", rate: "—", date: "Mar 18, 2026" },
];

function Finance() {
  const [activeTab, setActiveTab] = useState("products");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [products, setProducts] = useState(fiProducts);
  const { addToast } = useToast();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setShowAddModal(false);
    addToast("Credit application submitted successfully", "success");
  };

  const statusBadge = (s) => {
    const m = { Approved: "badge-success", Pending: "badge-warning", Declined: "badge-danger" };
    return `badge ${m[s] || "badge-info"}`;
  };

  const scoreColor = (score) => {
    if (score >= 750) return "var(--status-success)";
    if (score >= 700) return "var(--accent-primary)";
    if (score >= 650) return "var(--status-warning)";
    return "var(--status-danger)";
  };

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Finance & Insurance</h1>
          <p style={{ marginTop: 4 }}>F&I product menus and credit applications</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Application
          </button>
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: 24 }}>
        <button className={`tab-btn${activeTab === "products" ? " active" : ""}`} onClick={() => setActiveTab("products")}>F&I Products</button>
        <button className={`tab-btn${activeTab === "credit" ? " active" : ""}`} onClick={() => setActiveTab("credit")}>Credit Applications</button>
      </div>

      {/* F&I Products Menu */}
      {activeTab === "products" && (
        <>
          <div className="grid-4" style={{ marginBottom: 24 }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(0,212,170,0.12)" }}>📦</div>
              <div className="stat-value">{fiProducts.length}</div>
              <div className="stat-label">Products Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(102,126,234,0.12)" }}>📊</div>
              <div className="stat-value">76%</div>
              <div className="stat-label">Avg Penetration</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(16,185,129,0.12)" }}>💰</div>
              <div className="stat-value">$1,842</div>
              <div className="stat-label">Avg Per Deal</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(245,158,11,0.12)" }}>📈</div>
              <div className="stat-value">77.3%</div>
              <div className="stat-label">Avg Margin</div>
            </div>
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Retail Price</th>
                  <th>Dealer Cost</th>
                  <th>Margin</th>
                  <th>Popularity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", maxWidth: 300 }}>{p.description}</div>
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--accent-primary)" }}>{p.price}</td>
                    <td style={{ color: "var(--text-muted)" }}>{p.cost}</td>
                    <td><span className="badge badge-success">{p.margin}</span></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 80 }}>
                          <div className="progress-fill" style={{ width: `${p.popularity}%` }} />
                        </div>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{p.popularity}%</span>
                      </div>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline" onClick={() => setEditingProduct(p)}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Credit Applications */}
      {activeTab === "credit" && (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Amount</th>
                <th>Credit Score</th>
                <th>Lender</th>
                <th>Rate</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {creditApps.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="avatar-sm avatar">{app.customer.split(" ").map(n => n[0]).join("")}</div>
                      <span style={{ fontWeight: 600 }}>{app.customer}</span>
                    </div>
                  </td>
                  <td>{app.vehicle}</td>
                  <td style={{ fontWeight: 600 }}>{app.amount}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: scoreColor(app.score) }}>{app.score}</span>
                  </td>
                  <td>{app.lender}</td>
                  <td>{app.rate}</td>
                  <td><span className={statusBadge(app.status)}>{app.status}</span></td>
                  <td style={{ color: "var(--text-muted)" }}>{app.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* New Credit Application Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>New Credit Application</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">SSN</label>
                  <input type="password" placeholder="XXX-XX-XXXX" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <input type="date" className="form-input" required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Desired Vehicle</label>
                <input type="text" className="form-input" placeholder="e.g. 2025 Lexus RX" required />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Amount Financed ($)</label>
                  <input type="number" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Term (months)</label>
                  <select className="form-input">
                    <option>36</option>
                    <option>48</option>
                    <option>60</option>
                    <option>72</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Submit Application</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Edit Product Modal */}
      {editingProduct && createPortal(
        <div className="modal-overlay" onClick={() => setEditingProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit {editingProduct.name}</h3>
              <button className="modal-close" onClick={() => setEditingProduct(null)}>✕</button>
            </div>
            <form onSubmit={(e) => { 
                e.preventDefault(); 
                const formData = new FormData(e.target);
                setProducts(products.map(p => 
                  p.id === editingProduct.id 
                    ? { ...p, price: formData.get("price"), cost: formData.get("cost"), description: formData.get("description") }
                    : p
                ));
                addToast(`${editingProduct.name} updated successfully`, "success"); 
                setEditingProduct(null); 
              }}>
              <div className="grid-2" style={{ gap: 16 }}>
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Retail Price</label>
                  <input name="price" type="text" className="form-input" defaultValue={editingProduct.price} required />
                </div>
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Dealer Cost</label>
                  <input name="cost" type="text" className="form-input" defaultValue={editingProduct.cost} required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Description</label>
                <textarea name="description" className="form-input" style={{ minHeight: 80, resize: "vertical" }} defaultValue={editingProduct.description} required></textarea>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Changes</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setEditingProduct(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default Finance;
