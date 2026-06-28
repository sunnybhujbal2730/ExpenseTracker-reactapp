import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm.jsx";
import TodoList from "./TodoList.jsx";

export default function TodoPage() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("et_tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("et_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div>
      <div className="page-header page-header-row">
        <div>
          <h1>Financial Tasks & To-Dos</h1>
          <p>Organize bills, payments, subscription renewals and budget goals.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2.5fr", gap: "24px", alignItems: "start" }}>
        
        {/* Left Side: Summary & Quick Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="card" style={{ padding: "20px" }}>
            <h3 className="section-title" style={{ marginBottom: "16px" }}>📊 Task Overview</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Total Tasks:</span>
                <strong>{tasks.length}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Pending:</span>
                <span className="amount-negative" style={{ fontWeight: "700" }}>{pendingCount}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Completed:</span>
                <span className="amount-positive" style={{ fontWeight: "700" }}>{completedCount}</span>
              </div>
            </div>
            
            <div className="divider"></div>
            
            <span className="form-label" style={{ marginBottom: "8px", display: "block" }}>Filter Status</span>
            <div className="tabs" style={{ flexDirection: "column" }}>
              <button 
                onClick={() => setFilter("All")} 
                className={`tab-btn ${filter === "All" ? "active" : ""}`}
                style={{ textAlign: "left" }}
              >
                📁 All Tasks ({tasks.length})
              </button>
              <button 
                onClick={() => setFilter("Pending")} 
                className={`tab-btn ${filter === "Pending" ? "active" : ""}`}
                style={{ textAlign: "left" }}
              >
                ⏳ Pending ({pendingCount})
              </button>
              <button 
                onClick={() => setFilter("Completed")} 
                className={`tab-btn ${filter === "Completed" ? "active" : ""}`}
                style={{ textAlign: "left" }}
              >
                ✅ Completed ({completedCount})
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Form & List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <TodoForm addTask={addTask} />
          
          <div className="card">
            <h3 className="section-title" style={{ marginBottom: "20px" }}>
              📋 {filter} Tasks ({filteredTasks.length})
            </h3>
            <TodoList
              tasks={filteredTasks}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
              editTask={editTask}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
