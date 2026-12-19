import { useState, useEffect } from "react";
import "./App.css";

function App() {
const [task, setTask] = useState("");
const [tasks, setTasks] = useState(() =>{
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() =>{
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

function addTask() {
if (task.trim() === "") return;

const newTask = {
  id: Date.now(),
  text: task.trim(),
  completed: false
};

setTasks([...tasks, newTask]);
setTask("");
}

function deleteTask(id) {
setTasks(tasks.filter(item => item.id !== id));
}

function completeTask(id) {
setTasks(
tasks.map(item =>
item.id === id
? { ...item, completed: !item.completed }
: item
)
);
}

function editTask(id) {
const currentTask = tasks.find(item => item.id === id);
const newText = prompt("Edit task:", currentTask.text);

if (!newText || newText.trim() === "") return;

setTasks(
  tasks.map(item =>
    item.id === id
      ? { ...item, text: newText.trim() }
      : item
  )
);
}

return (
<div className="container">
<h1>TaskFlow</h1>
<p>Organize your day</p>

  <div className="input-box">
    <input
      type="text"
      placeholder="Enter a task..."
      value={task}
      onChange={e => setTask(e.target.value)}
    />

    <button onClick={addTask}>Add</button>
  </div>

  <ul>
    {tasks.map(item => (
      <li key={item.id}>
        <span className={item.completed ? "completed" : ""}>
          {item.text}
        </span>

        <div className="actions">
          <button
            className="complete-btn"
            onClick={() => completeTask(item.id)}
          >
            {item.completed ? "Undo" : "Done"}
          </button>

          <button
            className="edit-btn"
            onClick={() => editTask(item.id)}
          >
            Edit
          </button>

          <button onClick={() => deleteTask(item.id)}>
            Delete
          </button>
        </div>
      </li>
    ))}
  </ul>

  <p>Total tasks: {tasks.length}</p>

  <p>
    Completed: {tasks.filter(item => item.completed).length}
  </p>
</div>
);
}

export default App;