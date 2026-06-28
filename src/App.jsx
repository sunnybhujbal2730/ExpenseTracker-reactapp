import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import Navbar from "./Components/Navbar.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import TransactionsPage from "./Pages/TransactionsPage.jsx";
import Analytics from "./Pages/Analytics.jsx";
import TodoPage from "./Pages/TodoPage.jsx";
import "./App.css";

function ToastNotification() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="toast-container">
      <div className={`toast ${toast.type || 'info'}`}>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

function MainAppLayout() {
  return (
    <div className="app-layout">
      {/* Dynamic Toast Alerts */}
      <ToastNotification />

      {/* Navigation Layout */}
      <Navbar />

      {/* Main Routed Area */}
      <main className="main-content">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <MainAppLayout />
      </Router>
    </AppProvider>
  );
}
