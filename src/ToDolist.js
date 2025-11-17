import React, { useState } from "react";
import "./App.css";

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [fontSize, setFontSize] = useState(16);

  // NEW: background colour of the whole box
  const [bgColor, setBgColor] = useState("#ffffff");

  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([
        ...tasks,
        { text: input, completed: false, highlightColor: "" }
      ]);
      setInput("");
    }
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // NEW: change highlight colour
  const changeHighlight = (index, color) => {
    const newTasks = [...tasks];
    newTasks[index].highlightColor = color;
    setTasks(newTasks);
  };

  const updateTask = (index, newText) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText;
    setTasks(newTasks);
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div
      className="todo-list"
      style={{
        backgroundColor: bgColor,
        border: "3px solid black",
        padding: "20px",
        borderRadius: "10px",
        width: "350px"
      }}
    >
      <h2>To-Do List</h2>

      {/* Background Colour Picker */}
      <label>Background Colour: </label>
      <input
        type="color"
        value={bgColor}
        onChange={(e) => setBgColor(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={addTask}>Add</button>

      <div>
        <label>Font size: </label>
        <input
          type="range"
          min="12"
          max="32"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
        />
        {fontSize}px
      </div>

      <button onClick={clearTasks}>Clear All</button>

      <ul style={{ fontSize }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              backgroundColor: task.highlightColor || "transparent",
              padding: "5px",
              marginBottom: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(index)}
            />

            <input
              type="text"
              value={task.text}
              onChange={(e) => updateTask(index, e.target.value)}
            />

            {/* Colour Picker For Highlighting */}
            <input
              type="color"
              value={task.highlightColor || "#ffffff"}
              onChange={(e) => changeHighlight(index, e.target.value)}
              title="Pick highlight colour"
            />

            <button onClick={() => removeTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;
