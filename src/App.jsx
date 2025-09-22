import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import ExpensePage from "./Pages/ExpensePage.jsx";
import TodoPage from "./Pages/TodoPage.jsx";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
      
        <nav className="navbar">
          <NavLink
            to="/expenses"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Expenses
          </NavLink>
          <NavLink
            to="/todos"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            To-Do List
          </NavLink>
        </nav>

      
        <Routes>
          <Route path="/expenses" element={<ExpensePage />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="*" element={<ExpensePage />} /> {/* Default route */}
        </Routes>
      </div>
    </Router>
  );
}
