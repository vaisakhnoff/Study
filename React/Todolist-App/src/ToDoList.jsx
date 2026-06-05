import React, { useState } from "react";

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
    if (error) setError("");
  };


  const addTask = () => {
    const val = newTask.trim();

    if (val === "") {
      setError("Task cannot be empty.");
      return;
    }

    if (!/[a-zA-Z]/.test(val) || val.length < 3) {
      setError("Task must contain at least one letter.");
      return;
    }

    //const letterCount = (val.match(/[a-zA-Z]/g) || []).length;


    if (tasks.some((t) => t.text.toLowerCase() === val.toLowerCase())) {
      setError("Task already exists.");
      return;
    }

    setTasks((prev) => [...prev, { text: val, completed: false }]);
    setNewTask("");
    setError("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    setError("");
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(tasks[index].text);
    setError("");
  };

  const handleEditChange = (e) => {
    setEditValue(e.target.value);
    if (error) setError("");
  };

  const saveEdit = (index) => {
    const val = editValue.trim();

    if (val === "") {
      setError("Task cannot be empty.");
      return;
    }

    if (!/[a-zA-Z]/.test(val) || val.length < 3) {
      setError("Task must contain at least one letter and length should not under 3");
      return;
    }

    if (
      tasks.some(
        (t, i) => i !== index && t.text.toLowerCase() === val.toLowerCase()
      )
    ) {
      setError("Another task with the same text exists.");
      return;
    }

    setTasks((prev) =>
      prev.map((t, i) => (i === index ? { ...t, text: val } : t))
    );

    setEditIndex(null);
    setEditValue("");
    setError("");
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditValue("");
    setError("");
  };

  const moveTaskUp = (index) => {
    if (index === 0) return;

    setTasks((prev) => {
      const copy = [...prev];
      [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
      return copy;
    });
  };

  const moveTaskDown = (index) => {
    if (index === tasks.length - 1) return;

    setTasks((prev) => {
      const copy = [...prev];
      [copy[index], copy[index + 1]] = [copy[index + 1], copy[index]];
      return copy;
    });
  };

  const toggleComplete = (index) => {
    setTasks((prev) =>
      prev.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>
     
      <input
        type="text"
        placeholder="Enter a task..."
        value={newTask}
        onChange={handleInputChange}
      />
      <button onClick={addTask}>Add</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            {editIndex === index ? (
              <>
                <input value={editValue} onChange={handleEditChange} />
                <button onClick={() => saveEdit(index)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>
                <button onClick={() => toggleComplete(index)}>
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button onClick={() => startEdit(index)}>Edit</button>
                <button onClick={() => deleteTask(index)}>Delete</button>
                <button onClick={() => moveTaskUp(index)}>Up</button>
                <button onClick={() => moveTaskDown(index)}>Down</button>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ToDoList;
