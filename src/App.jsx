import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  return (
    <div className="container">
      <h1>Todo App</h1>

     
      <input 
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a new task"
      />
      <button onClick={() => {
        if (task.trim()) {
          setTodos([...todos, { text: task, completed: false }]);
          setTask('');
        }
      }}>
        Add Task
      </button>

      
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
          
            <input 
              type="checkbox" 
              checked={todo.completed} 
              onChange={() =>
                setTodos(todos.map((t, i) =>
                  i === index ? { ...t, completed: !t.completed } : t
                ))
              }
            />

            {/* Task text */}
            <span className={todo.completed ? "completed" : ""}>
              {todo.text}
            </span>

            {/* Delete button */}
            <button onClick={() => 
              setTodos(todos.filter((_, i) => i !== index))
            }>
              Delete
            </button>
          </li>
        ))}
      </ul>

     
      <p>Total tasks: {todos.length}</p>
    </div>
  );
}

export default App;
