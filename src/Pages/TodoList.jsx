import React, { useState } from "react";

export default function TodoList({ tasks, deleteTask, toggleComplete, editTask }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.title);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      editTask(id, editText.trim());
      setEditingId(null);
      setEditText("");
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state card">
        <div className="empty-state-icon">✅</div>
        <h3>All caught up!</h3>
        <p>No tasks found for this status.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {tasks.map((task) => {
        const isHigh = task.priority === "High";
        const isLow = task.priority === "Low";
        const priorityClass = isHigh 
          ? "priority-high" 
          : isLow 
            ? "priority-low" 
            : "priority-medium";

        return (
          <div key={task.id} className={`todo-item ${task.completed ? "done" : ""}`}>
            <div 
              className={`todo-checkbox ${task.completed ? "checked" : ""}`}
              onClick={() => toggleComplete(task.id)}
            >
              {task.completed && <span style={{ color: "white", fontSize: "12px", fontWeight: "bold" }}>✓</span>}
            </div>

            <div className="todo-content">
              {editingId === task.id ? (
                <div style={{ display: "flex", gap: "8px", width: "100%" }}>
                  <input
                    type="text"
                    className="form-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{ padding: "6px 12px" }}
                    autoFocus
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => saveEdit(task.id)}>Save</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <div className="todo-title">{task.title}</div>
                  <div className="todo-meta">
                    <span className={`priority-badge ${priorityClass}`}>
                      {task.priority} Priority
                    </span>
                    {task.dueDate && (
                      <span style={{ fontSize: "11px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "3px" }}>
                        📅 Due: {new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            {editingId !== task.id && (
              <div style={{ display: "flex", gap: "6px" }}>
                <button 
                  className="btn-icon" 
                  onClick={() => startEditing(task)}
                  title="Edit task name"
                >
                  ✏️
                </button>
                <button 
                  className="btn-icon" 
                  style={{ color: "var(--danger)" }}
                  onClick={() => deleteTask(task.id)}
                  title="Delete task"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
