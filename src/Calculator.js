import React, { useState } from "react";
import "./App.css";

const Calculator = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]); 
  
  const handleClick = (value) => {
    if (value === "C") {
      setInput(""); 
    } else if (value === "=") {
      try {
        const result = eval(input).toString(); 

        
        setHistory((prev) => [
          ...prev,
          { equation: input, answer: result }
        ]);

        setInput(result); 
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <input type="text" value={input} readOnly />

      <div className="buttons">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>

      
      <div className="history">
        <h3>History</h3>
        {history.length === 0 && <p>No calculations yet.</p>}
        <ul>
          {history.map((item, index) => (
            <li key={index}>
              {item.equation} = {item.answer}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Calculator;
