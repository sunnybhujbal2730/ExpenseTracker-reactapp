import React from "react";
import { useApp } from "../context/AppContext";

export default function Summary() {
  const { expenses, incomes, budget } = useApp();

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const netSavings = totalIncome - totalExpenses;

  // Category totals
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const sortedCategories = Object.keys(categoryTotals)
    .map(name => ({ name, value: categoryTotals[name] }))
    .sort((a, b) => b.value - a.value);

  // Financial health ratio (savings rate)
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  let statusMsg = "Add income and expenses to analyze your financial health.";
  let statusColor = "var(--text-secondary)";
  if (totalIncome > 0) {
    if (savingsRate >= 30) {
      statusMsg = "Excellent! You are saving 30%+ of your income. Keep investing!";
      statusColor = "var(--success)";
    } else if (savingsRate >= 10) {
      statusMsg = "Healthy. You are saving a good portion. Try to cut small leakages.";
      statusColor = "var(--warning)";
    } else if (savingsRate >= 0) {
      statusMsg = "Warning: Savings rate is low. Check your entertainment/shopping spend.";
      statusColor = "var(--warning)";
    } else {
      statusMsg = "Critical: You are spending more than you earn! Reduce high costs immediately.";
      statusColor = "var(--danger)";
    }
  }

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h3 className="section-title" style={{ marginBottom: "6px" }}>💡 Financial Health Insights</h3>
        <p style={{ fontSize: "13px", color: statusColor, fontWeight: "500" }}>{statusMsg}</p>
      </div>

      <div className="divider" style={{ margin: "0" }}></div>

      <div>
        <h4 style={{ fontSize: "14px", fontWeight: "700", marginBottom: "12px", color: "var(--text-primary)" }}>
          Top Spending Categories
        </h4>
        {sortedCategories.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sortedCategories.slice(0, 3).map((cat) => {
              const pct = totalExpenses > 0 ? (cat.value / totalExpenses) * 100 : 0;
              return (
                <div key={cat.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                    <span style={{ color: "var(--text-secondary)" }}>{cat.name}</span>
                    <span>
                      <strong>₹{cat.value.toLocaleString("en-IN")}</strong>
                      <span style={{ color: "var(--text-muted)", fontSize: "11px", marginLeft: "6px" }}>
                        ({pct.toFixed(0)}%)
                      </span>
                    </span>
                  </div>
                  <div className="progress-bar" style={{ height: "6px", margin: 0 }}>
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${pct}%`, 
                        background: "var(--accent-gradient)"
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>No categories to analyze yet.</p>
        )}
      </div>
    </div>
  );
}
