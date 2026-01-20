import { useState } from "react";

function App() {
  const [page, setPage] = useState("counter");

  return (
    <div style={{ padding: "20px" }}>
      <h1>React SPA Experiments</h1>

      <button onClick={() => setPage("counter")}>Counter</button>
      <button onClick={() => setPage("todo")}>To-Do</button>
      <button onClick={() => setPage("theme")}>Theme</button>
      <button onClick={() => setPage("form")}>Form</button>

      <hr />

      {page === "counter" && <Counter />}
      {page === "todo" && <Todo />}
      {page === "theme" && <Theme />}
      {page === "form" && <Form />}
    </div>
  );
}

/* Experiment 1 */
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter SPA</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

/* Experiment 2 */
function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div>
      <h2>To-Do List SPA</h2>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

/* Experiment 3 */
function Theme() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black",
        padding: "20px"
      }}
    >
      <h2>Theme Toggle SPA</h2>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}

/* Experiment 4 */
function Form() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Form SPA</h2>
      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}</p>
    </div>
  );
}

export default App;
