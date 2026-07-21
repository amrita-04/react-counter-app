import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <div className="buttons">
        <button
          className="decrease"
          onClick={() => setCount(count - 1)}
        >
          -
        </button>

        <button
          className="reset"
          onClick={() => setCount(0)}
        >
          Reset
        </button>

        <button
          className="increase"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default App;