import { useState } from "react";

function App() {
  const [count, setCount] = useState(1);

  const increment = () => {
    if (count < 5) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h2>Counter App</h2>

      <button onClick={decrement} disabled={count === 1}>
        -
      </button>

      <span style={{ margin: "0 20px", fontSize: "24px" }}>{count}</span>

      <button onClick={increment} disabled={count === 5}>
        +
      </button>

      {count === 5 && (
        <p style={{ color: "red", marginTop: "20px" }}>
          You cannot order more than 5 units.
        </p>
      )}
    </div>
  );
}

export default App;