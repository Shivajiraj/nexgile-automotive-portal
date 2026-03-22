import { useState } from "react";
import { useToast } from "../context/ToastContext";

const kpiMetrics = [
  { label: "Total Revenue", value: "$12.8M", trend: "+18.5%", trendDir: "up", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>, iconBg: "rgba(16, 185, 129, 0.12)", iconColor: "#10b981" },
  { label: "Gross Profit", value: "$3.4M", trend: "+12.3%", trendDir: "up", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>, iconBg: "rgba(102, 126, 234, 0.12)", iconColor: "#667eea" },
  { label: "Units Sold", value: "486", trend: "+9.1%", trendDir: "up", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>, iconBg: "rgba(0, 212, 170, 0.12)", iconColor: "#00d4aa" },
  { label: "Avg Transaction", value: "$42,580", trend: "-2.4%", trendDir: "down", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>, iconBg: "rgba(245, 158, 11, 0.12)", iconColor: "#f59e0b" },
];

const revenueData = [
  { month: "Apr", newCars: 820, usedCars: 540, service: 180, fi: 120 },
  { month: "May", newCars: 950, usedCars: 580, service: 195, fi: 135 },
  { month: "Jun", newCars: 880, usedCars: 620, service: 210, fi: 140 },
  { month: "Jul", newCars: 1020, usedCars: 650, service: 205, fi: 155 },
  { month: "Aug", newCars: 975, usedCars: 700, service: 220, fi: 160 },
  { month: "Sep", newCars: 1100, usedCars: 720, service: 235, fi: 175 },
  { month: "Oct", newCars: 1050, usedCars: 680, service: 225, fi: 165 },
  { month: "Nov", newCars: 890, usedCars: 590, service: 200, fi: 145 },
  { month: "Dec", newCars: 1200, usedCars: 750, service: 250, fi: 190 },
  { month: "Jan", newCars: 980, usedCars: 640, service: 210, fi: 150 },
  { month: "Feb", newCars: 1080, usedCars: 710, service: 230, fi: 170 },
  { month: "Mar", newCars: 1150, usedCars: 740, service: 245, fi: 185 },
];

const conversionStages = [
  { stage: "Website Visits", value: 15420, pct: 100 },
  { stage: "Lead Submissions", value: 2845, pct: 18.4 },
  { stage: "Showroom Visits", value: 1230, pct: 8.0 },
  { stage: "Test Drives", value: 876, pct: 5.7 },
  { stage: "Deals Closed", value: 486, pct: 3.2 },
];

const satisfactionData = [
  { category: "Sales Experience", score: 4.6, responses: 342 },
  { category: "Service Quality", score: 4.4, responses: 528 },
  { category: "Vehicle Delivery", score: 4.7, responses: 298 },
  { category: "F&I Process", score: 4.2, responses: 315 },
  { category: "Overall Satisfaction", score: 4.5, responses: 486 },
];

function Analytics() {
  const [period, setPeriod] = useState("monthly");
  const { addToast } = useToast();

  const handleExport = () => {
    addToast(`Generating ${period} analytics report...`, "info");
    
    // Create simple CSV content
    const headers = ["Metric", "Value", "Trend"];
    const rows = [
      ["Total Revenue", period === "yearly" ? "$145.2M" : period === "quarterly" ? "$39.5M" : "$12.8M", "+18.5%"],
      ["Gross Profit", period === "yearly" ? "$38.4M" : period === "quarterly" ? "$10.2M" : "$3.4M", "+12.3%"],
      ["Units Sold", period === "yearly" ? "5,280" : period === "quarterly" ? "1,420" : "486", "+9.1%"],
      ["Avg Transaction", "$42,580", "-2.4%"],
    ];
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nexgile_analytics_${period}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => addToast("Report downloaded successfully!", "success"), 1500);
  };

  const displayKpiMetrics = kpiMetrics.map(kpi => {
    if (period === "monthly") return kpi;
    if (period === "quarterly") {
      if (kpi.label === "Total Revenue") return { ...kpi, value: "$39.5M", trend: "+22.4%" };
      if (kpi.label === "Gross Profit") return { ...kpi, value: "$10.2M", trend: "+15.1%" };
      if (kpi.label === "Units Sold") return { ...kpi, value: "1,420", trend: "+11.2%" };
    }
    if (period === "yearly") {
      if (kpi.label === "Total Revenue") return { ...kpi, value: "$145.2M", trend: "+34.5%" };
      if (kpi.label === "Gross Profit") return { ...kpi, value: "$38.4M", trend: "+28.1%" };
      if (kpi.label === "Units Sold") return { ...kpi, value: "5,280", trend: "+18.4%" };
    }
    return kpi; // Avg transaction stays roughly the same
  });

  const displayRevenueData = period === "yearly" 
    ? [
        { month: "2021", newCars: 8500, usedCars: 6200, service: 2100, fi: 1400 },
        { month: "2022", newCars: 9200, usedCars: 6800, service: 2300, fi: 1550 },
        { month: "2023", newCars: 10500, usedCars: 7500, service: 2600, fi: 1700 },
        { month: "2024", newCars: 11800, usedCars: 8100, service: 2900, fi: 1950 },
      ]
    : period === "quarterly"
    ? [
        { month: "Q1", newCars: 3210, usedCars: 2090, service: 685, fi: 505 },
        { month: "Q2", newCars: 2650, usedCars: 1840, service: 615, fi: 430 },
        { month: "Q3", newCars: 3095, usedCars: 2050, service: 660, fi: 490 },
        { month: "Q4", newCars: 3140, usedCars: 2020, service: 660, fi: 485 },
      ]
    : revenueData;

  const maxRevenue = Math.max(...displayRevenueData.map(d => d.newCars + d.usedCars + d.service + d.fi));

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p style={{ marginTop: 4 }}>Performance metrics & business intelligence</p>
        </div>
        <div className="page-header-actions">
          <div className="tabs">
            <button className={`tab-btn${period === "monthly" ? " active" : ""}`} onClick={() => setPeriod("monthly")}>Monthly</button>
            <button className={`tab-btn${period === "quarterly" ? " active" : ""}`} onClick={() => setPeriod("quarterly")}>Quarterly</button>
            <button className={`tab-btn${period === "yearly" ? " active" : ""}`} onClick={() => setPeriod("yearly")}>Yearly</button>
          </div>
          <button className="btn btn-secondary" onClick={handleExport}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {displayKpiMetrics.map((kpi, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon" style={{ background: kpi.iconBg, color: kpi.iconColor }}>{kpi.icon}</div>
            <div className="stat-value">{kpi.value}</div>
            <div className="stat-label">{kpi.label}</div>
            <span className={`stat-trend ${kpi.trendDir}`}>
              {kpi.trendDir === "up" ? "↑" : "↓"} {kpi.trend}
            </span>
          </div>
        ))}
      </div>

      {/* Revenue Trends Chart */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <h3>Revenue Trends</h3>
          <div className="chart-legend" style={{ flexDirection: "row", gap: 20 }}>
            <div className="legend-item"><div className="legend-dot" style={{ background: "#667eea" }} /> New Cars</div>
            <div className="legend-item"><div className="legend-dot" style={{ background: "#00d4aa" }} /> Used Cars</div>
            <div className="legend-item"><div className="legend-dot" style={{ background: "#f59e0b" }} /> Service</div>
            <div className="legend-item"><div className="legend-dot" style={{ background: "#8b5cf6" }} /> F&I</div>
          </div>
        </div>
        <div className="chart-bars" style={{ height: 220 }}>
          {displayRevenueData.map((d, i) => {
            const total = d.newCars + d.usedCars + d.service + d.fi;
            return (
              <div className="chart-bar-wrapper" key={i}>
                <span className="chart-bar-value">${(total / 1000).toFixed(0)}K</span>
                <div 
                  style={{ display: "flex", flexDirection: "column", width: "100%", maxWidth: 40, height: `${(total / maxRevenue) * 100}%`, transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)", cursor: "pointer", transformOrigin: "bottom" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "scaleY(1.02)"; e.currentTarget.style.boxShadow = "0 0 24px rgba(102,126,234,0.4)"; e.currentTarget.style.filter = "brightness(1.15)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "scaleY(1)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.filter = "none"; }}
                >
                  <div style={{ flex: d.newCars, background: "linear-gradient(180deg, #764ba2 0%, #667eea 100%)", borderRadius: "6px 6px 0 0" }} />
                  <div style={{ flex: d.usedCars, background: "linear-gradient(180deg, #10b981 0%, #00d4aa 100%)" }} />
                  <div style={{ flex: d.service, background: "linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%)" }} />
                  <div style={{ flex: d.fi, background: "linear-gradient(180deg, #c084fc 0%, #8b5cf6 100%)", borderRadius: "0 0 4px 4px" }} />
                </div>
                <span className="chart-bar-label">{d.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Sales Conversion Funnel */}
        <div className="card">
          <div className="card-header">
            <h3>Sales Conversion Funnel</h3>
          </div>
          <div className="funnel-chart">
            {conversionStages.map((stage, i) => (
              <div className="funnel-step" key={i}>
                <div className="funnel-bar" style={{
                  width: `${Math.max(stage.pct, 20)}%`,
                  background: ["linear-gradient(90deg, #667eea, #764ba2)", "linear-gradient(90deg, #764ba2, #a78bfa)", "linear-gradient(90deg, #00d4aa, #10b981)", "linear-gradient(90deg, #fbbd23, #f59e0b)", "linear-gradient(90deg, #10b981, #059669)"][i],
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  transition: "all 0.3s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.filter = "brightness(1.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.filter = "none"; }}
                >
                  {stage.stage}
                </div>
                <span className="funnel-value">{stage.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: "12px 0", borderTop: "1px solid var(--border-color)" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Overall Conversion: </span>
            <span style={{ fontWeight: 700, color: "var(--accent-primary)" }}>3.2%</span>
          </div>
        </div>

        {/* Customer Satisfaction */}
        <div className="card">
          <div className="card-header">
            <h3>Customer Satisfaction</h3>
            <span className="badge badge-success">4.5 / 5.0</span>
          </div>
          {satisfactionData.map((item, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>{item.category}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>⭐ {item.score} <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>({item.responses})</span></span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(item.score / 5) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Department Performance */}
      <div className="card">
        <div className="card-header">
          <h3>Department Performance</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Revenue</th>
              <th>Gross Profit</th>
              <th>Margin</th>
              <th>Target</th>
              <th>Achievement</th>
            </tr>
          </thead>
          <tbody>
            {[
              { dept: "New Vehicle Sales", revenue: "$7.2M", profit: "$1.8M", margin: "25%", target: "$7.0M", pct: 103 },
              { dept: "Used Vehicle Sales", revenue: "$3.8M", profit: "$1.1M", margin: "29%", target: "$4.0M", pct: 95 },
              { dept: "Service & Parts", revenue: "$1.4M", profit: "$420K", margin: "30%", target: "$1.3M", pct: 108 },
              { dept: "F&I Products", revenue: "$980K", profit: "$680K", margin: "69%", target: "$900K", pct: 109 },
            ].map((d, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{d.dept}</td>
                <td>{d.revenue}</td>
                <td style={{ color: "var(--accent-primary)" }}>{d.profit}</td>
                <td>{d.margin}</td>
                <td style={{ color: "var(--text-muted)" }}>{d.target}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="progress-bar" style={{ width: 80 }}>
                      <div className="progress-fill" style={{ width: `${Math.min(d.pct, 100)}%` }} />
                    </div>
                    <span className={`badge ${d.pct >= 100 ? "badge-success" : "badge-warning"}`}>{d.pct}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Analytics;
