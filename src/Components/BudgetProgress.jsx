import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function BudgetProgress() {
  const { expenses, budget, setBudget } = useState ? useApp() : {}; // handle pre-render safety
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [newBudget, setNewBudget] = useState(budget);

  // Compute expenses for current month
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthlyExpensesTotal = expenses
    .filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const percentUsed = budget > 0 ? (monthlyExpensesTotal / budget) * 100 : 0;
  const clampedPercent = Math.min(percentUsed, 100);

  // Budget status style/color
  let statusColor = "var(--success)";
  let statusText = "Good (Under Budget)";
  if (percentUsed >= 100) {
    statusColor = "var(--danger)";
    statusText = "Exceeded Budget!";
  } else if (percentUsed >= 80) {
    statusColor = "var(--warning)";
    statusText = "Approaching Limit (80%+)";
  }

  const handleSaveBudget = (e) => {
    e.preventDefault();
    const val = parseFloat(newBudget);
    if (!isNaN(val) && val > 0) {
      setBudget(val);
      setIsEditingBudget(false);
    }
  };

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 className="section-title" style={{ margin: 0 }}>📊 Monthly Budget Limit</h3>
        {!isEditingBudget ? (
          <button className="btn btn-secondary btn-sm" onClick={() => { setNewBudget(budget); setIsEditingBudget(true); }}>
            ✏️ Set Budget
          </button>
        ) : (
          <form onSubmit={handleSaveBudget} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input 
              type="number" 
              className="form-input" 
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              style={{ width: "90px", padding: "6px 10px", fontSize: "12px" }}
              min="1"
              required
            />
            <button type="submit" className="btn btn-primary btn-sm">Save</button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsEditingBudget(false)}>X</button>
          </form>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px" }}>
        <span>Spent: <strong>₹{monthlyExpensesTotal.toLocaleString("en-IN")}</strong></span>
        <span>Limit: <strong>₹{budget.toLocaleString("en-IN")}</strong></span>
      </div>

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ 
            width: `${clampedPercent}%`, 
            background: percentUsed >= 100 
              ? "linear-gradient(90deg, #ef4444, #f87171)" 
              : percentUsed >= 80 
                ? "linear-gradient(90deg, #f59e0b, #fbbf24)" 
                : "linear-gradient(90deg, #10b981, #34d399)"
          }}
        ></div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
          Status: <strong style={{ color: statusColor }}>{statusText}</strong>
        </span>
        <span style={{ fontSize: "12px", fontWeight: "700", color: statusColor }}>
          {percentUsed.toFixed(1)}% used
        </span>
      </div>
    </div>
  );
}
