import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ExpenseForm({ onClose }) {
  const { addExpense, addIncome, CATEGORIES, INCOME_CATEGORIES } = useApp();
  const [type, setType] = useState("expense"); // "expense" | "income"
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || !category) return;

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) return;

    const payload = {
      title,
      amount: numericAmount,
      category,
      date,
      notes,
    };

    if (type === "expense") {
      addExpense(payload);
    } else {
      addIncome(payload);
    }

    // Reset Form
    setTitle("");
    setAmount("");
    setCategory("");
    setNotes("");
    setDate(new Date().toISOString().split("T")[0]);

    if (onClose) onClose();
  };

  const currentCategories = type === "expense" ? CATEGORIES : INCOME_CATEGORIES;

  return (
    <form onSubmit={handleSubmit} className="form-grid" style={{ gap: "20px" }}>
      <div className="form-group" style={{ gridColumn: "1 / -1" }}>
        <span className="form-label">Transaction Type</span>
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${type === "expense" ? "active" : ""}`}
            onClick={() => {
              setType("expense");
              setCategory("");
            }}
          >
            💸 Expense
          </button>
          <button
            type="button"
            className={`tab-btn ${type === "income" ? "active" : ""}`}
            onClick={() => {
              setType("income");
              setCategory("");
            }}
          >
            💰 Income
          </button>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="tx-title">Title</label>
        <input
          id="tx-title"
          type="text"
          className="form-input"
          placeholder="e.g. Grocery shopping"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="tx-amount">Amount (₹)</label>
        <input
          id="tx-amount"
          type="number"
          className="form-input"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="any"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="tx-category">Category</label>
        <select
          id="tx-category"
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select category</option>
          {currentCategories.map((cat) => (
            <option key={cat.name} value={cat.name}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="tx-date">Date</label>
        <input
          id="tx-date"
          type="date"
          className="form-input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group" style={{ gridColumn: "1 / -1" }}>
        <label className="form-label" htmlFor="tx-notes">Notes (Optional)</label>
        <textarea
          id="tx-notes"
          className="form-textarea"
          placeholder="Add details about this transaction..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", gap: "12px", marginTop: "10px" }}>
        <button type="submit" className="btn btn-primary btn-full">
          {type === "expense" ? "➕ Add Expense" : "➕ Add Income"}
        </button>
        {onClose && (
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
