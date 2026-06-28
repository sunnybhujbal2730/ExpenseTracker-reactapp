import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function MonthlyChart({ expenses, incomes }) {
  // Generate past 6 months labels
  const getPast6Months = () => {
    const months = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      months.push({
        key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
        label: `${monthNames[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`,
        income: 0,
        expense: 0
      });
    }
    return months;
  };

  const monthlyData = getPast6Months();

  // Populate data
  expenses.forEach(exp => {
    const expDate = new Date(exp.date);
    const key = `${expDate.getFullYear()}-${String(expDate.getMonth() + 1).padStart(2, '0')}`;
    const monthObj = monthlyData.find(m => m.key === key);
    if (monthObj) {
      monthObj.expense += exp.amount;
    }
  });

  incomes.forEach(inc => {
    const incDate = new Date(inc.date);
    const key = `${incDate.getFullYear()}-${String(incDate.getMonth() + 1).padStart(2, '0')}`;
    const monthObj = monthlyData.find(m => m.key === key);
    if (monthObj) {
      monthObj.income += inc.amount;
    }
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          padding: "10px 14px",
          borderRadius: "10px",
          boxShadow: "var(--shadow)"
        }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-primary)" }}>{label}</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", fontSize: "13px" }}>
              <span style={{ color: "var(--success)" }}>💰 Income:</span>
              <strong style={{ color: "var(--text-primary)" }}>₹{payload[0].value.toLocaleString("en-IN")}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", fontSize: "13px" }}>
              <span style={{ color: "var(--danger)" }}>💸 Expense:</span>
              <strong style={{ color: "var(--text-primary)" }}>₹{payload[1].value.toLocaleString("en-IN")}</strong>
            </div>
            <div style={{ 
              borderTop: "1px solid var(--border)", 
              paddingTop: "4px", 
              marginTop: "4px", 
              display: "flex", 
              justify: "space-between",
              fontSize: "13px"
            }}>
              <span style={{ color: "var(--text-secondary)" }}>Savings:</span>
              <strong style={{ color: (payload[0].value - payload[1].value >= 0) ? "var(--success)" : "var(--danger)" }}>
                ₹{(payload[0].value - payload[1].value).toLocaleString("en-IN")}
              </strong>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <h3 className="chart-title">📈 Income vs Expenses Trend</h3>
      <p className="chart-subtitle">Comparison of earnings and spending over the last 6 months</p>

      <div style={{ width: "100%", height: "230px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={monthlyData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" stroke="var(--text-secondary)" tickLine={false} style={{ fontSize: "11px" }} />
            <YAxis stroke="var(--text-secondary)" tickLine={false} style={{ fontSize: "11px" }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              iconType="circle"
              wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
              formatter={(value) => <span style={{ color: "var(--text-secondary)" }}>{value === "income" ? "Income" : "Expense"}</span>}
            />
            <Bar dataKey="income" fill="var(--success)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" fill="var(--accent-1)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
