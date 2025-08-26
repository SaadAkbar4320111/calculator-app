import { useState } from "react";
import "./App.css";

function App() {
  const [input1, setInput1] = useState(""); 
  const [input2, setInput2] = useState(""); 
  const [operator, setOperator] = useState(""); 
  const [result, setResult] = useState(null); 
  const [activeInput, setActiveInput] = useState(null); 

  // Add numbers
  function handleClick(num) {
    if (activeInput === "input1") {
      setInput1((prev) => prev + num);
    } else if (activeInput === "input2") {
      setInput2((prev) => prev + num);
    }
  }

  // Delete last character
  function handleDelete() {
    if (activeInput === "input1") {
      setInput1((prev) => prev.slice(0, -1));
    } else if (activeInput === "input2") {
      setInput2((prev) => prev.slice(0, -1));
    }
      else if (activeInput === "operator") {
      setOperator("");
    }
  }

  // Set operator
  function handleOperator(op) {
    setOperator(op);
  }

  // Calculate result
  function calculate() {
    if (!input1 || !input2 || !operator) {
    alert("Please fill all the fields");
    return;
  }

    const num1 = Number(input1);
    const num2 = Number(input2);

    if (operator === "+") setResult(num1 + num2);
    else if (operator === "-") setResult(num1 - num2);
    else if (operator === "*") setResult(num1 * num2);
    else if (operator === "/") {
      if (num2 === 0) {
        setResult("Error (÷0)");
      } else {
        setResult(num1 / num2);
      }
    }
  }

  // Clear All
  function clearAll() {
    setInput1("");
    setInput2("");
    setOperator("");
    setResult(null);
    setActiveInput(null);
  }

  return (
    <div className="calculator">
      <h1>CALCULATOR</h1>
      {/* First Input */}
      <input
        value={input1}
        onFocus={() => setActiveInput("input1")}
        readOnly
        placeholder="Input 1"
      />

      {/* Operator */}
      <input
        value={operator}
        readOnly
        onFocus={() => setActiveInput("operator")}
        placeholder="Operator"
      />

      {/* Second Input */}
      <input
        value={input2}
        onFocus={() => setActiveInput("input2")}
        readOnly
        placeholder="Input 2"
      />

      {/* Buttons */}
      <div>
        <div className="container">
        <div className="firstRow">
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        </div>
        <div className="secondRow">
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        </div>
        <div className="thirdRow">
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        </div>
        <div className="fourthRow">
        <button onClick={handleDelete}>Delete</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={calculate}>=</button>
        </div>
        <div className="Operators">
        <button onClick={() => handleOperator("+")}>+</button>
        <button onClick={() => handleOperator("-")}>-</button>
        <button onClick={() => handleOperator("*")}>x</button>
        <button onClick={() => handleOperator("/")}>/</button>
        </div>
        </div>
        <div className="clearAll">
        <button onClick={clearAll}>Clear All</button>
        </div>
      </div>

      {/* Result */}
      {result !== null && <h2>Result: {result}</h2>}
    </div>
  );
}

export default App;
