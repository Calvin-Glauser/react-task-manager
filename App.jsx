import React, { useState } from 'react';

function Header() {
  return <h1>Task Manager</h1>;
}

function TaskInput({ onAdd }) {
  const [text, setText] = useState('');

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  }

  return (
    <form onSubmit={submit}>
      <label>New task <input value={text} onChange={event => setText(event.target.value)} /></label>
      <button disabled={!text.trim()}>Add</button>
    </form>
  );
}

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        {task.completed ? <s>{task.text}</s> : task.text}
      </label>
      <button onClick={() => onDelete(task.id)} aria-label={`Delete ${task.text}`}>Delete</button>
    </li>
  );
}

function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) return <p>No tasks yet.</p>;
  return (
    <ul>
      {tasks.map(task => <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />)}
    </ul>
  );
}

function Stats({ tasks }) {
  const completed = tasks.filter(task => task.completed).length;
  return <p role="status">Total: {tasks.length} | Completed: {completed}</p>;
}

export default function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(text) {
    const task = { id: crypto.randomUUID(), text, completed: false };
    setTasks(current => [...current, task]);
  }

  function toggleTask(id) {
    setTasks(current => current.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function deleteTask(id) {
    setTasks(current => current.filter(task => task.id !== id));
  }

  return (
    <main>
      <Header />
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      <Stats tasks={tasks} />
    </main>
  );
}
