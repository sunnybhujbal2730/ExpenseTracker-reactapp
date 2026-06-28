import React, { useState } from "react";

export default function TodoForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ 
      title: title.trim(), 
      priority,
      dueDate: dueDate || null
    });
    setTitle("");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: "20px", marginBottom: "20px" }}>
      <h3 className="section-title" style={{ marginBottom: "16px" }}>📝 Add New Task</h3>
      <div className="form-grid" style={{ alignItems: "end" }}>
        <div className="form-group" style={{ flex: "2" }}>
          <label className="form-label">Task Description</label>
          <input
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Priority</label>
          <select 
            className="form-select"
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Due Date</label>
          <input
            type="date"
            className="form-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ height: "43px" }}>
          ➕ Add
        </button>
      </div>
    </form>
  );
}
