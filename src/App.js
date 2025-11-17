import React from "react";
import Calculator from "./Calculator";
import ToDoList from "./ToDolist"; // Match the exact file name
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Interactive Dashboard</h1>
      <div className="dashboard">
        <Calculator />
        <ToDoList />
      </div>
    </div>
  );
}

export default App;
