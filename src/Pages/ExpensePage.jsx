import React, { useState } from "react";
import ExpenseForm from "../Components/ExpenseForm.jsx";
import ExpenseList from "../Components/ExpenseList.jsx";
import Summary from "../Components/Summary.jsx";

export default function ExpensePage() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState(5000);

  const addExpense = (newExpense) => setExpenses([...expenses, newExpense]);
  const deleteExpense = (id) =>
    setExpenses(expenses.filter((exp) => exp.id !== id));

  const filteredExpenses =
    filter === "All" ? expenses : expenses.filter((exp) => exp.category === filter);

  const searchedExpenses = filteredExpenses.filter((exp) =>
    exp.title.toLowerCase().includes(search.toLowerCase())
  );

  const sortedExpenses = [...searchedExpenses].sort((a, b) => {
    if (sortOrder === "asc") return a.amount - b.amount;
    if (sortOrder === "desc") return b.amount - a.amount;
    return 0;
  });

  return (
    <div>
      <h1>Expense Tracker</h1>

      <div style={{ marginBottom: "15px" }}>
        <label>
          Monthly Budget: ₹
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(parseFloat(e.target.value))}
            style={{ padding: "5px", width: "120px", marginLeft: "5px" }}
          />
        </label>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
        </select>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="none">Sort by Amount</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      <ExpenseForm addExpense={addExpense} />
      <ExpenseList expenses={sortedExpenses} deleteExpense={deleteExpense} />
      <Summary expenses={sortedExpenses} budget={budget} />
    </div>
  );
}
