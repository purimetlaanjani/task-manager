import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    const res = await fetch('http://localhost:5000/api/tasks');
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => { loadTasks(); }, []);

  const addTask = async () => {
    if (!title) return;
    await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    setTitle('');
    loadTasks();
  };

  const deleteTask = async (id) => {
    await fetch('http://localhost:5000/api/tasks/' + id, { method: 'DELETE' });
    loadTasks();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>My Tasks ✨</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter new task..."
        style={{ padding: '10px', width: '250px' }}
      />
      <button onClick={addTask} style={{ padding: '10px 20px', background: 'purple', color: 'white', border: 'none', marginLeft: '10px' }}>
        Add
      </button>
      <ul style={{ listStyle: 'none' }}>
        {tasks.map(t => (
          <li key={t._id} style={{ margin: '10px' }}>
            {t.title} <button onClick={() => deleteTask(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;