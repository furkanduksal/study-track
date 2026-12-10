import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'study-track.tasks';
const filters = ['All', 'To do', 'Done'];

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function TaskRow({ task, onToggle, onDelete }) {
  return (
    <li className={task.done ? 'task done' : 'task'}>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span><strong>{task.title}</strong><small>{task.course}</small></span>
      </label>
      <button className="delete" type="button" aria-label={'Delete ' + task.title} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [tasks]);

  const doneCount = tasks.filter(task => task.done).length;
  const progress = tasks.length ? Math.round(doneCount / tasks.length * 100) : 0;
  const visibleTasks = tasks.filter(task => filter === 'All' || task.done === (filter === 'Done'));

  function addTask(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = data.get('title').trim();
    const course = data.get('course').trim();
    if (!title || !course) {
      setError('Enter a task and its course.');
      return;
    }
    const task = { id: crypto.randomUUID(), title, course, done: false };
    setTasks(previous => [task, ...previous]);
    setFilter('To do');
    setError('');
    form.reset();
    form.elements.namedItem("title").focus();
  }

  function toggleTask(id) {
    setTasks(previous => previous.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id) {
    setTasks(previous => previous.filter(task => task.id !== id));
  }

  return (
    <main>
      <header>
        <h1>Study Track<span>.</span></h1>
        <p>Keep track of assignments, revision and exam prep.</p>
      </header>

      <section className="progress-card" aria-labelledby="progress-title">
        <div className="section-heading">
          <h2 id="progress-title">Study progress</h2>
          <strong>{progress}%</strong>
        </div>
        <progress aria-labelledby="progress-title" max="100" value={progress} />
        <p>{doneCount} of {tasks.length} tasks complete</p>
      </section>

      <section className="workspace" aria-labelledby="tasks-title">
        <h2 id="tasks-title">Tasks</h2>
        <form onSubmit={addTask}>
          <label>Task<input name="title" placeholder="Review React state" maxLength="100" required /></label>
          <label>Course<input name="course" placeholder="Web Development" maxLength="60" required /></label>
          <button className="primary" type="submit">Add task</button>
        </form>
        {error && <p role="alert" className="error">{error}</p>}
        {saveError && <p role="alert" className="error">Changes could not be saved in this browser.</p>}

        <div className="filters" role="group" aria-label="Filter tasks">
          {filters.map(option => (
            <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {option}
            </button>
          ))}
        </div>
        {visibleTasks.length ? (
          <ul className="task-list">
            {visibleTasks.map(task => <TaskRow key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />)}
          </ul>
        ) : (
          <p className="empty">{tasks.length ? 'No tasks in this view.' : 'Add your first study task above.'}</p>
        )}
      </section>
    </main>
  );
}
