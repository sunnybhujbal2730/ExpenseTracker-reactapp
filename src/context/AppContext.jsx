import React, { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const AppContext = createContext();

export const CATEGORIES = [
  { name: "Food", icon: "🍔", color: "#f97316" },
  { name: "Transport", icon: "🚗", color: "#3b82f6" },
  { name: "Shopping", icon: "🛍️", color: "#8b5cf6" },
  { name: "Health", icon: "💊", color: "#10b981" },
  { name: "Education", icon: "📚", color: "#f59e0b" },
  { name: "Entertainment", icon: "🎬", color: "#ec4899" },
  { name: "Bills", icon: "🧾", color: "#6366f1" },
  { name: "Travel", icon: "✈️", color: "#14b8a6" },
  { name: "Investment", icon: "📈", color: "#22c55e" },
  { name: "Other", icon: "📦", color: "#94a3b8" },
];

export const INCOME_CATEGORIES = [
  { name: "Salary", icon: "💼", color: "#22c55e" },
  { name: "Freelance", icon: "💻", color: "#06b6d4" },
  { name: "Business", icon: "🏢", color: "#f59e0b" },
  { name: "Investment", icon: "📈", color: "#8b5cf6" },
  { name: "Other", icon: "💰", color: "#94a3b8" },
];

function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [expenses, setExpenses] = useState(() => loadFromStorage("et_expenses", []));
  const [incomes, setIncomes] = useState(() => loadFromStorage("et_incomes", []));
  const [budget, setBudget] = useState(() => loadFromStorage("et_budget", 10000));
  const [theme, setTheme] = useState(() => loadFromStorage("et_theme", "dark"));
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem("et_expenses", JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem("et_incomes", JSON.stringify(incomes)); }, [incomes]);
  useEffect(() => { localStorage.setItem("et_budget", JSON.stringify(budget)); }, [budget]);
  useEffect(() => {
    localStorage.setItem("et_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Expenses CRUD
  const addExpense = (data) => {
    const expense = { id: uuidv4(), ...data, createdAt: new Date().toISOString() };
    const newExpenses = [expense, ...expenses];
    setExpenses(newExpenses);
    const monthTotal = newExpenses
      .filter(e => new Date(e.date).getMonth() === new Date().getMonth())
      .reduce((sum, e) => sum + e.amount, 0);
    const pct = (monthTotal / budget) * 100;
    if (pct >= 100) showToast("⚠️ Budget exceeded this month!", "error");
    else if (pct >= 80) showToast("🔔 You've used 80%+ of your budget!", "warning");
    else showToast("✅ Expense added successfully!", "success");
  };

  const editExpense = (id, data) => {
    setExpenses(expenses.map(e => e.id === id ? { ...e, ...data } : e));
    showToast("✏️ Expense updated!", "success");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
    showToast("🗑️ Expense deleted.", "info");
  };

  // Income CRUD
  const addIncome = (data) => {
    setIncomes([{ id: uuidv4(), ...data, createdAt: new Date().toISOString() }, ...incomes]);
    showToast("💰 Income added!", "success");
  };

  const editIncome = (id, data) => {
    setIncomes(incomes.map(i => i.id === id ? { ...i, ...data } : i));
    showToast("✏️ Income updated!", "success");
  };

  const deleteIncome = (id) => {
    setIncomes(incomes.filter(i => i.id !== id));
    showToast("🗑️ Income deleted.", "info");
  };

  // CSV Export
  const exportCSV = () => {
    const headers = ["Title", "Amount", "Category", "Date", "Notes", "Type"];
    const rows = [
      ...expenses.map(e => [e.title, e.amount, e.category, e.date, e.notes || "", "Expense"]),
      ...incomes.map(i => [i.title, i.amount, i.category, i.date, i.notes || "", "Income"]),
    ];
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expense_tracker_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("📤 CSV exported successfully!", "success");
  };

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  return (
    <AppContext.Provider value={{
      expenses, incomes, budget, setBudget, theme, toggleTheme, toast,
      addExpense, editExpense, deleteExpense,
      addIncome, editIncome, deleteIncome,
      exportCSV, showToast, CATEGORIES, INCOME_CATEGORIES,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
