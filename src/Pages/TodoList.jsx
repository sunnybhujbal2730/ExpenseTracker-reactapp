import React, { useState } from "react";

export default function TodoList({ tasks, deleteTask, toggleComplete, editTask }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.title);
  };

  const saveEdit = (id) => {
    editTask(id, editText);
    setEditingId(null);
    setEditText("");
  };

  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "8px",
            padding: "8px",
            backgroundColor: task.completed ? "#d4edda" : "#f9f9f9",
            borderRadius: "6px",
          }}
        >
          <div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task.id)}
            />
            {editingId === task.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span
                style={{
                  marginLeft: "8px",
                  textDecoration: task.completed ? "line-through" : "none",
                  fontWeight:
                    task.priority === "High"
                      ? "bold"
                      : task.priority === "Medium"
                      ? "normal"
                      : "lighter",
                  color:
                    task.priority === "High"
                      ? "#e74c3c"
                      : task.priority === "Medium"
                      ? "#333"
                      : "#777",
                }}
              >
                {task.title} ({task.priority})
              </span>
            )}
          </div>

          <div>
            {editingId === task.id ? (
              <button onClick={() => saveEdit(task.id)}>Save</button>
            ) : (
              <button onClick={() => startEditing(task)}>Edit</button>
            )}
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
