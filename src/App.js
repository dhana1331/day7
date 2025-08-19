import React, { useState } from "react";
import "./App.css"; // CSS import

function App() {
  // 1. Counter State
  const [count, setCount] = useState(0);

  // 2. Alert Button
  const showAlert = () => {
    alert("Hello! You clicked the button 🚀");
  };

  // 3. Textbox State
  const [text, setText] = useState("");

  // 4. Feedback Collector State
  const [good, setGood] = useState(0);
  const [average, setAverage] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div className="app">
      <h1>🌟 React State, Events & Advanced Concepts 🌟</h1>

      {/* 1. Counter */}
      <section className="card">
        <h2>1. Counter Example</h2>
        <p className="count">Count: {count}</p>
        <div className="btn-group">
          <button onClick={() => setCount(count + 1)}>➕ Increment</button>
          <button onClick={() => setCount(count - 1)}>➖ Decrement</button>
        </div>
      </section>

      {/* 2. Alert Button */}
      <section className="card">
        <h2>2. Alert Example</h2>
        <button onClick={showAlert}>⚡ Click Me</button>
      </section>

      {/* 3. Textbox State */}
      <section className="card">
        <h2>3. Textbox Example</h2>
        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p className="text-output">Real-time Text: {text}</p>
      </section>

      {/* 4. Feedback Collector App */}
      <section className="card">
        <h2>4. Feedback Collector App</h2>
        <div className="btn-group">
          <button onClick={() => setGood(good + 1)}>👍 Good</button>
          <button onClick={() => setAverage(average + 1)}>😊 Average</button>
          <button onClick={() => setBad(bad + 1)}>👎 Bad</button>
        </div>

        <h3>Results</h3>
        <p className="results">
          Good: {good} | Average: {average} | Bad: {bad}
        </p>
      </section>
    </div>
  );
}

export default App;
