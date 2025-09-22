import React from "react";

export default function Summary({ expenses, budget }) {
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const currentMonth = new Date().getMonth();
  const currentMonthExpenses = expenses.filter(
    (exp) => new Date(exp.date).getMonth() === currentMonth
  );
  const monthlyTotal = currentMonthExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  const monthlyColor = monthlyTotal > budget ? "red" : "green";
  const progressPercent = Math.min((monthlyTotal / budget) * 100, 100);

  return (
    <div className="summary">
      <h3>Total Spent: ₹{total}</h3>
      <h4 style={{ color: monthlyColor }}>
        This Month: ₹{monthlyTotal} / Budget: ₹{budget}
      </h4>

 
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%`, backgroundColor: monthlyColor }}
        ></div>
      </div>

      {Object.keys(categoryTotals).map((cat) => (
        <p key={cat}>
          {cat}: ₹{categoryTotals[cat]}
        </p>
      ))}
    </div>
  );
}
