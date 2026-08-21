import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? "app dark" : "app"}>

      <div className="counter-card">

        <p className="subtitle">USESTATE PROJECT</p>

        <h1>Counter</h1>

        <div className="count-display">
          {count}
        </div>

        <div className="button-group">

          <button onClick={decrement}>
            −
          </button>

          <button onClick={reset}>
            Reset
          </button>

          <button onClick={increment}>
            +
          </button>

        </div>

        <button
          className="theme-button"
          onClick={toggleTheme}
        >
          {isDark ? "☀️ Light Theme" : "🌙 Dark Theme"}
        </button>

      </div>

    </div>
  );
}

export default App;