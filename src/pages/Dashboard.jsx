import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const kpiData = [
  {
    label: "Total Inventory",
    value: "847",
    trend: "+12",
    trendDir: "up",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>,
    iconBg: "rgba(0, 212, 170, 0.12)",
    iconColor: "#00d4aa",
  },
  {
    label: "Monthly Sales",
    value: "156",
    trend: "+8.3%",
    trendDir: "up",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>,
    iconBg: "rgba(102, 126, 234, 0.12)",
    iconColor: "#667eea",
  },
  {
    label: "Active Service Orders",
    value: "63",
    trend: "-5",
    trendDir: "down",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    iconBg: "rgba(245, 158, 11, 0.12)",
    iconColor: "#f59e0b",
  },
  {
    label: "Revenue (MTD)",
    value: "$4.2M",
    trend: "+14.2%",
    trendDir: "up",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    iconBg: "rgba(16, 185, 129, 0.12)",
    iconColor: "#10b981",
  },
];

const chartData = [
  { month: "Jul", value: 65 },
  { month: "Aug", value: 72 },
  { month: "Sep", value: 58 },
  { month: "Oct", value: 84 },
  { month: "Nov", value: 91 },
  { month: "Dec", value: 78 },
  { month: "Jan", value: 95 },
  { month: "Feb", value: 88 },
  { month: "Mar", value: 102 },
];

const recentLeads = [
  { name: "Michael Chen", source: "Website Inquiry", vehicle: "2025 BMW X5", value: "$72,500", status: "Hot" },
  { name: "Sarah Johnson", source: "Walk-in", vehicle: "2025 Mercedes GLE", value: "$68,900", status: "Warm" },
  { name: "David Wilson", source: "Phone Call", vehicle: "2024 Audi Q7", value: "$65,200", status: "Hot" },
  { name: "Emily Brown", source: "Referral", vehicle: "2025 Lexus RX", value: "$54,800", status: "New" },
  { name: "James Miller", source: "AutoTrader", vehicle: "2024 Tesla Model Y", value: "$48,990", status: "Warm" },
];

const serviceQueue = [
  { vehicle: "2023 Toyota Camry", service: "Oil Change & Inspection", time: "9:00 AM", status: "In Progress", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
  { vehicle: "2024 Honda CR-V", service: "Brake Replacement", time: "10:30 AM", status: "Waiting", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg> },
  { vehicle: "2022 Ford F-150", service: "Transmission Service", time: "11:00 AM", status: "Scheduled", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> },
  { vehicle: "2024 Chevrolet Tahoe", service: "Tire Rotation & Balance", time: "1:00 PM", status: "Scheduled", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16 9-4-4-4 4"/></svg> },
  { vehicle: "2023 Nissan Altima", service: "A/C Repair", time: "2:30 PM", status: "Scheduled", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5l-5 5M7 5l5 5M7 19l5-5M17 19l-5-5"/></svg> },
];

function Dashboard() {
  const [timeframe, setTimeframe] = useState("monthly");
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { user } = useAuth();

  const isQuarterly = timeframe === "quarterly";

  const displayKpiData = kpiData.map(kpi => {
    if (!isQuarterly) return kpi;
    if (kpi.label === "Monthly Sales") return { ...kpi, label: "Quarterly Sales", value: "482", trend: "+12.4%" };
    if (kpi.label === "Revenue (MTD)") return { ...kpi, label: "Revenue (QTD)", value: "$12.8M", trend: "+18.1%" };
    if (kpi.label === "Total Inventory") return { ...kpi, value: "912", trend: "+45", trendDir: "up" };
    if (kpi.label === "Active Service Orders") return { ...kpi, value: "185", trend: "+14", trendDir: "up" };
    return kpi;
  });

  const quarterlyChartData = [
    { month: "Q1", value: 285 },
    { month: "Q2", value: 260 },
    { month: "Q3", value: 310 },
    { month: "Q4", value: 345 },
  ];
  
  const displayChartData = isQuarterly ? quarterlyChartData : chartData;
  const maxVal = Math.max(...displayChartData.map((d) => d.value));

  const handleExport = () => {
    addToast("Generating sales report...", "info");
    
    // Create simple CSV content
    const headers = ["Month", "Sales", "Revenue", "Leads"];
    const rows = [
      ["Jan", "95", "$2.1M", "340"],
      ["Feb", "88", "$1.9M", "310"],
      ["Mar", "102", "$2.3M", "380"],
      ["Apr", "110", "$2.5M", "410"],
    ];
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nexgile_sales_report_${timeframe}.csv`);
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => addToast("Report downloaded successfully!", "success"), 1000);
  };

  const handleNewDeal = () => {
    navigate("/sales");
  };

  return (
    <div className="page-container animate-in">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ marginTop: 4 }}>Welcome back, {user?.name?.split(' ')[0] || "there"}. Here's your dealership overview.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={handleExport}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export Report
          </button>
          <button className="btn btn-primary" onClick={handleNewDeal}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Deal
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="dashboard-stats">
        {displayKpiData.map((kpi, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon" style={{ background: kpi.iconBg, color: kpi.iconColor }}>
              {kpi.icon}
            </div>
            <div className="stat-value">{kpi.value}</div>
            <div className="stat-label">{kpi.label}</div>
            <span className={`stat-trend ${kpi.trendDir}`}>
              {kpi.trendDir === "up" ? "↑" : "↓"} {kpi.trend}
            </span>
          </div>
        ))}
      </div>

      {/* Charts + Recent Leads Row */}
      <div className="dashboard-grid">
        {/* Inventory Turnover Chart */}
        <div className="card">
          <div className="card-header">
            <h3>Inventory Turnover</h3>
            <div className="tabs">
              <button className={`tab-btn ${!isQuarterly ? "active" : ""}`} onClick={() => setTimeframe("monthly")}>Monthly</button>
              <button className={`tab-btn ${isQuarterly ? "active" : ""}`} onClick={() => setTimeframe("quarterly")}>Quarterly</button>
            </div>
          </div>
          <div className="chart-bars">
            {displayChartData.map((d, i) => (
              <div className="chart-bar-wrapper" key={i}>
                <span className="chart-bar-value">{d.value}</span>
                <div
                  className="chart-bar"
                  style={{ height: `${(d.value / maxVal) * 100}%` }}
                />
                <span className="chart-bar-label">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Leads</h3>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate("/sales")}>View All</button>
          </div>
          <div className="leads-list">
            {recentLeads.map((lead, i) => (
              <div className="lead-item" key={i}>
                <div className="avatar">{lead.name.split(" ").map(n => n[0]).join("")}</div>
                <div className="lead-info">
                  <div className="lead-name">{lead.name}</div>
                  <div className="lead-source">{lead.source} · {lead.vehicle}</div>
                </div>
                <span className="lead-value">{lead.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Queue Summary */}
      <div className="dashboard-grid-equal">
        <div className="card">
          <div className="card-header">
            <h3>Service Queue</h3>
            <span className="badge badge-info">{serviceQueue.length} Active</span>
          </div>
          {serviceQueue.map((item, i) => (
            <div className="service-queue-item" key={i}>
              <div className="sq-info">
                <div className="sq-type-icon" style={{ background: "rgba(0, 212, 170, 0.1)" }}>
                  {item.icon}
                </div>
                <div className="sq-details">
                  <div className="sq-vehicle">{item.vehicle}</div>
                  <div className="sq-service">{item.service}</div>
                </div>
              </div>
              <div className="sq-time">
                <div>{item.time}</div>
                <span className={`badge ${item.status === "In Progress" ? "badge-success" : item.status === "Waiting" ? "badge-warning" : "badge-info"}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats / Sales Funnel */}
        <div className="card">
          <div className="card-header">
            <h3>Sales Funnel</h3>
          </div>
          <div className="funnel-chart">
            {[
              { label: "Leads", value: 342, pct: 100, color: "#667eea" },
              { label: "Contacted", value: 245, pct: 72, color: "#764ba2" },
              { label: "Test Drives", value: 128, pct: 37, color: "#00d4aa" },
              { label: "Negotiations", value: 84, pct: 25, color: "#f59e0b" },
              { label: "Closed Deals", value: 56, pct: 16, color: "#10b981" },
            ].map((step, i) => (
              <div className="funnel-step" key={i}>
                <div className="funnel-bar" style={{ width: `${step.pct}%`, background: step.color }}>
                  {step.label}
                </div>
                <span className="funnel-value">{step.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
