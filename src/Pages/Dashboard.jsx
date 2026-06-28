import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import StatCard from "../Components/StatCard";
import BudgetProgress from "../Components/BudgetProgress";
import ExpenseForm from "../Components/ExpenseForm";
import ExpenseList from "../Components/ExpenseList";
import Summary from "../Components/Summary";

export default function Dashboard() {
  const { expenses, incomes, budget } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const netBalance = totalIncome - totalExpenses;

  // Process recent transactions (both expenses and incomes merged and sorted by date)
  const unifiedTransactions = [
    ...expenses.map(e => ({ ...e, type: "expense" })),
    ...incomes.map(i => ({ ...i, type: "income" }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const recentTransactions = unifiedTransactions.slice(0, 4);

  // Compute trends/stats comparison vs budget
  const expensePercentage = budget > 0 ? (totalExpenses / budget) * 100 : 0;
  const balanceTrend = totalIncome > 0 ? {
    type: netBalance >= 0 ? "up" : "down",
    value: `${((netBalance / totalIncome) * 100).toFixed(0)}% saved`
  } : null;

  return (
    <div>
      <div className="page-header page-header-row">
        <div>
          <h1>Welcome Back!</h1>
          <p>Here's your financial overview for this month.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
          ➕ Add Transaction
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stat-grid">
        <StatCard 
          label="Net Balance" 
          value={`₹${netBalance.toLocaleString("en-IN")}`} 
          subText="Current net savings"
          icon="💳" 
          color="#06b6d4"
          trend={balanceTrend}
        />
        <StatCard 
          label="Total Income" 
          value={`₹${totalIncome.toLocaleString("en-IN")}`} 
          subText="Total earnings to date"
          icon="💰" 
          color="#22c55e"
        />
        <StatCard 
          label="Total Expenses" 
          value={`₹${totalExpenses.toLocaleString("en-IN")}`} 
          subText={`₹${totalExpenses.toLocaleString("en-IN")} spent`}
          icon="💸" 
          color="#7c3aed"
          trend={expensePercentage > 0 ? {
            type: expensePercentage >= 100 ? "down" : expensePercentage >= 80 ? "neutral" : "up",
            value: `${expensePercentage.toFixed(0)}% budget`
          } : null}
        />
      </div>

      {/* Middle Row: Budget Progress & Financial health Insights */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", marginBottom: "28px" }}>
        <BudgetProgress />
        <Summary />
      </div>

      {/* Recent Transactions list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h3 className="section-title">🕒 Recent Transactions</h3>
        <ExpenseList transactions={recentTransactions} itemsPerPage={4} />
      </div>

      {/* Modal for Add Transaction */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">New Transaction</h3>
              <button className="btn-icon" onClick={() => setShowAddForm(false)}>❌</button>
            </div>
            <ExpenseForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
