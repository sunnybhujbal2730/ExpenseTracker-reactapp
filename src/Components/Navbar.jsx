import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { theme, toggleTheme, exportCSV } = useApp();

  return (
    <>
      {/* Desktop Sidebar Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-logo-icon">💼</div>
          <div>
            <h2>FinSight</h2>
            <span>PRO TRACKER</span>
          </div>
        </div>

        <div className="navbar-section-label">General</div>
        
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span className="nav-link-icon">📊</span>
          <span>Dashboard</span>
          <span className="nav-link-dot"></span>
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span className="nav-link-icon">💸</span>
          <span>Transactions</span>
          <span className="nav-link-dot"></span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span className="nav-link-icon">📈</span>
          <span>Analytics</span>
          <span className="nav-link-dot"></span>
        </NavLink>

        <NavLink
          to="/todos"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span className="nav-link-icon">✅</span>
          <span>To-Do List</span>
          <span className="nav-link-dot"></span>
        </NavLink>

        <div className="navbar-footer">
          <button onClick={exportCSV} className="btn btn-secondary btn-full btn-sm" style={{ marginBottom: "12px" }}>
            📤 Export CSV
          </button>
          
          <button onClick={toggleTheme} className="theme-toggle">
            <span>{theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}</span>
            <div className="theme-toggle-track">
              <div className="theme-toggle-thumb"></div>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="mobile-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "mobile-nav-item active" : "mobile-nav-item")}
        >
          <span>📊</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) => (isActive ? "mobile-nav-item active" : "mobile-nav-item")}
        >
          <span>💸</span>
          <span>Transactions</span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) => (isActive ? "mobile-nav-item active" : "mobile-nav-item")}
        >
          <span>📈</span>
          <span>Analytics</span>
        </NavLink>

        <NavLink
          to="/todos"
          className={({ isActive }) => (isActive ? "mobile-nav-item active" : "mobile-nav-item")}
        >
          <span>✅</span>
          <span>To-Do</span>
        </NavLink>
      </div>
    </>
  );
}
