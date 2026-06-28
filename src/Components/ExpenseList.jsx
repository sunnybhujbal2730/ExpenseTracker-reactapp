import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ExpenseList({ transactions, itemsPerPage = 8 }) {
  const { deleteExpense, deleteIncome, editExpense, CATEGORIES, INCOME_CATEGORIES } = useApp();
  
  const [currentPage, setCurrentPage] = useState(1);
  const [editingItem, setEditingItem] = useState(null); // stores the transaction being edited

  // State for Edit Form
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editNotes, setEditNotes] = useState("");

  const handleStartEdit = (tx) => {
    setEditingItem(tx);
    setEditTitle(tx.title);
    setEditAmount(tx.amount);
    setEditCategory(tx.category);
    setEditDate(tx.date.split("T")[0]);
    setEditNotes(tx.notes || "");
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editTitle || !editAmount || !editCategory) return;

    const updatedData = {
      title: editTitle,
      amount: parseFloat(editAmount),
      category: editCategory,
      date: editDate,
      notes: editNotes,
    };

    if (editingItem.type === "expense") {
      editExpense(editingItem.id, updatedData);
    } else {
      editIncome(editingItem.id, updatedData);
    }

    setEditingItem(null);
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="empty-state card">
        <div className="empty-state-icon">💸</div>
        <h3>No transactions found</h3>
        <p>Start adding income or expenses to see them here.</p>
      </div>
    );
  }

  // Pagination
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = transactions.slice(indexOfFirstItem, indexOfLastItem);

  const getCategoryMeta = (categoryName, type) => {
    const pool = type === "expense" ? CATEGORIES : INCOME_CATEGORIES;
    return pool.find(c => c.name === categoryName) || { icon: "📦", color: "#94a3b8" };
  };

  return (
    <div className="card" style={{ padding: "20px" }}>
      <div className="expense-table-wrapper">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Details</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((tx) => {
              const meta = getCategoryMeta(tx.category, tx.type);
              const isExpense = tx.type === "expense";
              return (
                <tr key={tx.id} className="expense-row-enter">
                  <td className="expense-title-cell">
                    <strong>{tx.title}</strong>
                    {tx.notes && <span style={{ display: "block" }}>{tx.notes}</span>}
                  </td>
                  <td>
                    <span 
                      className="badge" 
                      style={{ 
                        backgroundColor: `${meta.color}15`, 
                        color: meta.color,
                        border: `1px solid ${meta.color}30`
                      }}
                    >
                      {meta.icon} {tx.category}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>
                    {new Date(tx.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td>
                    <span className={isExpense ? "amount-negative" : "amount-positive"}>
                      {isExpense ? "-" : "+"}₹{tx.amount.toLocaleString("en-IN")}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                      <button 
                        className="btn-icon" 
                        onClick={() => handleStartEdit(tx)}
                        title="Edit transaction"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-icon" 
                        style={{ color: "var(--danger)" }}
                        onClick={() => isExpense ? deleteExpense(tx.id) : deleteIncome(tx.id)}
                        title="Delete transaction"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="page-btn" 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          >
            &lt;
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button 
              key={i + 1} 
              className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button 
            className="page-btn" 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          >
            &gt;
          </button>
        </div>
      )}

      {/* Premium Edit Modal */}
      {editingItem && (
        <div className="modal-overlay" onClick={() => setEditingItem(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Edit {editingItem.type === "expense" ? "Expense" : "Income"}</h3>
              <button className="btn-icon" onClick={() => setEditingItem(null)}>❌</button>
            </div>
            <form onSubmit={handleSaveEdit} className="form-grid">
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label className="form-label">Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-select" 
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  required
                >
                  {(editingItem.type === "expense" ? CATEGORIES : INCOME_CATEGORIES).map(cat => (
                    <option key={cat.name} value={cat.name}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label className="form-label">Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label className="form-label">Notes (Optional)</label>
                <textarea 
                  className="form-textarea" 
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                />
              </div>

              <div style={{ gridColumn: "1 / -1", display: "flex", gap: "10px", marginTop: "12px" }}>
                <button type="submit" className="btn btn-primary btn-full">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditingItem(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
