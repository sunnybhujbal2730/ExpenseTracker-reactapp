import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useApp } from "../context/AppContext";

export default function CategoryChart({ expenses }) {
  const { CATEGORIES } = useApp();

  // Process data
  const dataMap = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const chartData = Object.keys(dataMap).map(catName => {
    const meta = CATEGORIES.find(c => c.name === catName) || { icon: "📦", color: "#94a3b8" };
    return {
      name: catName,
      value: dataMap[catName],
      icon: meta.icon,
      color: meta.color,
      pct: totalExpenses > 0 ? (dataMap[catName] / totalExpenses) * 100 : 0
    };
  }).sort((a, b) => b.value - a.value);

  // Custom tooltips
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          padding: "10px 14px",
          borderRadius: "10px",
          boxShadow: "var(--shadow)"
        }}>
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{data.icon} {data.name}</span>
          <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", marginTop: "4px" }}>
            ₹{data.value.toLocaleString("en-IN")}
          </div>
          <span style={{ fontSize: "11px", color: "var(--success)", fontWeight: "600" }}>
            {data.pct.toFixed(1)}% of total
          </span>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="card" style={{ height: "300px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
        <span>No expense data for charts</span>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="chart-title">🏷️ Expenses by Category</h3>
      <p className="chart-subtitle">Breakdown of your spending habits</p>

      <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ width: "100%", height: "200px", flex: "1", minWidth: "180px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="category-legend" style={{ flex: "1.2", minWidth: "180px" }}>
          {chartData.slice(0, 5).map((item) => (
            <div key={item.name} className="legend-item">
              <div className="legend-dot" style={{ backgroundColor: item.color }}></div>
              <span className="legend-label">{item.icon} {item.name}</span>
              <span className="legend-amount">₹{item.value.toLocaleString("en-IN")}</span>
              <span className="legend-pct">{item.pct.toFixed(0)}%</span>
            </div>
          ))}
          {chartData.length > 5 && (
            <div style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "right" }}>
              + {chartData.length - 5} more categories
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
