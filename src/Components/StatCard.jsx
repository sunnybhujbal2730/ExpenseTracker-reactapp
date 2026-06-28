import React from "react";

export default function StatCard({ label, value, subText, icon, color = "var(--accent-1)", trend }) {
  return (
    <div className="stat-card" style={{ borderColor: `rgba(255, 255, 255, 0.08)` }}>
      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        <div className="stat-card-icon" style={{ backgroundColor: `${color}15`, color: color }}>
          {icon}
        </div>
      </div>
      <div className="stat-card-value">{value}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <span className="stat-card-sub">{subText}</span>
        {trend && (
          <span className={`stat-card-trend ${trend.type === "up" ? "trend-up" : trend.type === "down" ? "trend-down" : "trend-neutral"}`}>
            {trend.type === "up" ? "↑" : trend.type === "down" ? "↓" : "•"} {trend.value}
          </span>
        )}
      </div>
    </div>
  );
}
