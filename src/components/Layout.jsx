import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "../App.css";

function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className={`main-wrapper${collapsed ? " collapsed" : ""}`}>
        <Navbar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;