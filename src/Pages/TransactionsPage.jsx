import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import ExpenseList from "../Components/ExpenseList";
import ExpenseForm from "../Components/ExpenseForm";

export default function TransactionsPage() {
  const { expenses, incomes, CATEGORIES, INCOME_CATEGORIES } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter States
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All"); // "All" | "Expense" | "Income"
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("date-desc"); // "date-desc" | "date-asc" | "amount-desc" | "amount-asc"

  // Merge transactions with type tag
  const unifiedTransactions = [
    ...expenses.map(e => ({ ...e, type: "expense" })),
    ...incomes.map(i => ({ ...i, type: "income" }))
  ];

  // Filtering
  const filtered = unifiedTransactions.filter((tx) => {
    const matchesSearch = tx.title.toLowerCase().includes(search.toLowerCase()) || 
                          (tx.notes && tx.notes.toLowerCase().includes(search.toLowerCase()));
    
    const matchesType = typeFilter === "All" || 
                        (typeFilter === "Expense" && tx.type === "expense") ||
                        (typeFilter === "Income" && tx.type === "income");

    const matchesCategory = categoryFilter === "All" || tx.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === "date-desc") return new Date(b.date) - new Date(a.date);
    if (sortOrder === "date-asc") return new Date(a.date) - new Date(b.date);
    if (sortOrder === "amount-desc") return b.amount - a.amount;
    if (sortOrder === "amount-asc") return a.amount - b.amount;
    return 0;
  });

  const availableCategories = typeFilter === "Income" ? INCOME_CATEGORIES : CATEGORIES;

  return (
    <div>
      <div className="page-header page-header-row">
        <div>
          <h1>Transactions History</h1>
          <p>Search, filter, edit, or export your full transaction logs.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
          ➕ Add Transaction
        </button>
      </div>

      {/* Filters Bar */}
      <div className="card" style={{ padding: "20px", marginBottom: "20px" }}>
        <div className="filters-bar">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by title or notes..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", width: "100%" }}>
            <div className="form-group" style={{ flex: "1", minWidth: "120px" }}>
              <select className="form-select" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setCategoryFilter("All"); }}>
                <option value="All">All Types</option>
                <option value="Expense">Expenses</option>
                <option value="Income">Incomes</option>
              </select>
            </div>

            <div className="form-group" style={{ flex: "1.2", minWidth: "140px" }}>
              <select className="form-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="All">All Categories</option>
                {typeFilter !== "All" && availableCategories.map(c => (
                  <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                ))}
                {typeFilter === "All" && [...CATEGORIES, ...INCOME_CATEGORIES]
                  .filter((v, i, self) => self.findIndex(t => t.name === v.name) === i)
                  .map(c => (
                    <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                  ))
                }
              </select>
            </div>

            <div className="form-group" style={{ flex: "1.5", minWidth: "160px" }}>
              <select className="form-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="amount-desc">Highest Amount</option>
                <option value="amount-asc">Lowest Amount</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <ExpenseList transactions={sorted} />

      {/* Add Transaction Modal */}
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
