import { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "../context/ToastContext";

const vehicleData = [
  { id: 1, vin: "1HGCV1F34PA027831", year: 2025, make: "Honda", model: "Accord", trim: "Sport", price: 32890, status: "In Stock", color: "Pearl White", mileage: 12, daysInStock: 8 },
  { id: 2, vin: "5YJSA1E26MF123456", year: 2025, make: "Tesla", model: "Model 3", trim: "Long Range", price: 46990, status: "In Transit", color: "Midnight Silver", mileage: 5, daysInStock: 3 },
  { id: 3, vin: "WBA5R1C51KA098765", year: 2024, make: "BMW", model: "330i", trim: "xDrive", price: 48750, status: "In Stock", color: "Alpine White", mileage: 22, daysInStock: 24 },
  { id: 4, vin: "WDDZF4JB4KA543210", year: 2024, make: "Mercedes", model: "C300", trim: "4MATIC", price: 51200, status: "Sold", color: "Obsidian Black", mileage: 18, daysInStock: 45 },
  { id: 5, vin: "19UDE2F76PA112233", year: 2025, make: "Acura", model: "TLX", trim: "A-Spec", price: 44500, status: "In Stock", color: "Apex Blue", mileage: 8, daysInStock: 12 },
  { id: 6, vin: "JTDKN3DU5A1234567", year: 2025, make: "Toyota", model: "Camry", trim: "XSE", price: 34280, status: "In Stock", color: "Celestial Silver", mileage: 15, daysInStock: 6 },
  { id: 7, vin: "3MW5R1J04M8901234", year: 2024, make: "BMW", model: "M340i", trim: "xDrive", price: 62500, status: "Reserved", color: "Tanzanite Blue", mileage: 30, daysInStock: 18 },
  { id: 8, vin: "WAUFFAFL5EN654321", year: 2025, make: "Audi", model: "A4", trim: "Premium Plus", price: 45900, status: "In Stock", color: "Daytona Gray", mileage: 10, daysInStock: 9 },
];

const statusBadge = (status) => {
  const map = {
    "In Stock": "badge-success",
    "In Transit": "badge-info",
    "Sold": "badge-danger",
    "Reserved": "badge-warning",
  };
  return `badge ${map[status] || "badge-info"}`;
};

function Inventory() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { addToast } = useToast();

  const handleImport = () => {
    addToast("Downloading CSV template...", "info");
    
    // Create template CSV content
    const headers = ["VIN", "Year", "Make", "Model", "Trim", "Price", "Status", "Color", "Mileage"];
    const sampleRow = ["1HGCV1F34PA027831", "2025", "Honda", "Accord", "Sport", "32890", "In Stock", "Pearl White", "12"];
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + sampleRow.join(",");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "inventory_import_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => addToast("Template downloaded. Fill it out to import inventory.", "success"), 1500);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setShowAddModal(false);
    addToast("New vehicle added to inventory", "success");
  };

  const filtered = vehicleData.filter((v) => {
    const matchSearch = `${v.year} ${v.make} ${v.model} ${v.vin}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || v.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const inStock = vehicleData.filter(v => v.status === "In Stock").length;
  const avgDays = Math.round(vehicleData.reduce((s, v) => s + v.daysInStock, 0) / vehicleData.length);
  const totalValue = vehicleData.filter(v => v.status !== "Sold").reduce((s, v) => s + v.price, 0);

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Vehicle Inventory</h1>
          <p style={{ marginTop: 4 }}>{vehicleData.length} vehicles · {inStock} in stock</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={handleImport}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Import CSV
          </button>
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Vehicle
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid-4 section-gap" style={{ marginBottom: 24, marginTop: 0 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,212,170,0.12)", color: "#00d4aa" }}>🚗</div>
          <div className="stat-value">{vehicleData.length}</div>
          <div className="stat-label">Total Vehicles</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(102,126,234,0.12)", color: "#667eea" }}>📊</div>
          <div className="stat-value">{avgDays}d</div>
          <div className="stat-label">Avg. Days in Stock</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}>💵</div>
          <div className="stat-value">${(totalValue / 1000000).toFixed(1)}M</div>
          <div className="stat-label">Inventory Value</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(245,158,11,0.12)", color: "#f59e0b" }}>⚡</div>
          <div className="stat-value">4.2x</div>
          <div className="stat-label">Turn Rate</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="filter-bar">
          <div className="search-box" style={{ maxWidth: 320 }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by make, model, or VIN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-input form-select"
            style={{ width: 160 }}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="In Stock">In Stock</option>
            <option value="In Transit">In Transit</option>
            <option value="Reserved">Reserved</option>
            <option value="Sold">Sold</option>
          </select>
        </div>
      </div>

      {/* Vehicle Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>VIN</th>
              <th>Price</th>
              <th>Status</th>
              <th>Color</th>
              <th>Days in Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={v.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{v.year} {v.make} {v.model}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{v.trim}</div>
                </td>
                <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{v.vin}</td>
                <td style={{ fontWeight: 600 }}>${v.price.toLocaleString()}</td>
                <td><span className={statusBadge(v.status)}>{v.status}</span></td>
                <td>{v.color}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {v.daysInStock}
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${Math.min(v.daysInStock / 60 * 100, 100)}%` }} />
                    </div>
                  </div>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => setSelectedVehicle(v)} title="View Details">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vehicle Detail Modal */}
      {selectedVehicle && createPortal(
        <div className="modal-overlay" onClick={() => setSelectedVehicle(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model} {selectedVehicle.trim}</h3>
              <button className="modal-close" onClick={() => setSelectedVehicle(null)}>✕</button>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">VIN</label>
                <div style={{ fontFamily: "monospace", color: "var(--text-primary)" }}>{selectedVehicle.vin}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <span className={statusBadge(selectedVehicle.status)}>{selectedVehicle.status}</span>
              </div>
              <div className="form-group">
                <label className="form-label">Price</label>
                <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)" }}>${selectedVehicle.price.toLocaleString()}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Color</label>
                <div>{selectedVehicle.color}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Mileage</label>
                <div>{selectedVehicle.mileage} mi</div>
              </div>
              <div className="form-group">
                <label className="form-label">Days in Stock</label>
                <div>{selectedVehicle.daysInStock} days</div>
              </div>
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { setSelectedVehicle(null); addToast("Started deal process", "success"); }}>Start Deal</button>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setSelectedVehicle(null); addToast("Vehicle details updated", "success"); }}>Edit Vehicle</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Add Vehicle Modal */}
      {showAddModal && createPortal(
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Vehicle</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">VIN</label>
                  <input type="text" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Make</label>
                  <input type="text" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Model</label>
                  <input type="text" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Year</label>
                  <input type="number" className="form-input" required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Condition & Status</label>
                <select className="form-input">
                  <option>In Stock</option>
                  <option>In Transit</option>
                  <option>Reserved</option>
                </select>
              </div>
              <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Vehicle</button>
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

export default Inventory;