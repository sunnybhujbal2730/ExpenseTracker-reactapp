import React from "react";
import { useApp } from "../context/AppContext";
import CategoryChart from "../Components/CategoryChart";
import MonthlyChart from "../Components/MonthlyChart";

export default function Analytics() {
  const { expenses, incomes } = useApp();

  return (
    <div>
      <div className="page-header">
        <h1>Financial Analytics</h1>
        <p>Interactive visual breakdown of your incomes and expenses.</p>
      </div>

      <div className="charts-grid">
        <CategoryChart expenses={expenses} />
        <MonthlyChart expenses={expenses} incomes={incomes} />
      </div>

      <div className="card" style={{ marginTop: "24px" }}>
        <h3 className="section-title">📊 Key Metrics Analysis</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginTop: "12px" }}>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Avg Expense per Tx</span>
            <h4 style={{ fontSize: "20px", fontWeight: "800", color: "var(--text-primary)", marginTop: "4px" }}>
              ₹{expenses.length > 0 
                ? (expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length).toFixed(0)
                : 0
              }
            </h4>
          </div>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Total Transactions</span>
            <h4 style={{ fontSize: "20px", fontWeight: "800", color: "var(--text-primary)", marginTop: "4px" }}>
              {expenses.length + incomes.length}
            </h4>
          </div>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Savings Margin</span>
            <h4 style={{ fontSize: "20px", fontWeight: "800", color: "var(--success)", marginTop: "4px" }}>
              {incomes.length > 0
                ? `${((incomes.reduce((sum, i) => sum + i.amount, 0) - expenses.reduce((sum, e) => sum + e.amount, 0)) / incomes.reduce((sum, i) => sum + i.amount, 0) * 100).toFixed(1)}%`
                : "0%"
              }
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
