import React from "react";

const categoryColors = {
  Food: "#ff6b6b",
  Transport: "#4dabf7",
  Shopping: "#845ef7",
};

export default function ExpenseList({ expenses, deleteExpense }) {
  if (expenses.length === 0) return <p>No expenses found!</p>;

  return (
    <ul className="expense-list">
      {expenses.map((exp) => (
        <li
          key={exp.id}
          className="expense-item"
          style={{ borderLeft: `6px solid ${categoryColors[exp.category]}` }}
        >
          <div>
            <strong>{exp.title}</strong> - ₹{exp.amount} ({exp.category}) -{" "}
            {new Date(exp.date).toLocaleDateString()}
          </div>
          <button onClick={() => deleteExpense(exp.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}
