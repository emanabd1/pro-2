import React, { useState } from "react";
import TaskInput from "./TaskInput";
import './TaskList.css'; 

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]); 
  };

  const toggleTaskCompletion = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(newTasks);
  };

  const editTask = (index, newText) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, text: newText } : task
    );
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="task-list">
      <h1>MY TODO APP</h1>
      
      <TaskInput onAddTask={addTask} />
      <ul>
        {tasks.map((task, index) => (
          <li key={index} className={task.completed ? 'task-item completed' : 'task-item'}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTaskCompletion(index)}
              className="task-checkbox"
            />
            <span className="task-text">
              {task.text}
            </span>
            <div className="task-actions">
              <button onClick={() => {
                const newText = prompt("Edit task:", task.text);
                if (newText !== null) {
                  editTask(index, newText);
                }
              }} className="edit-button">Edit</button>
              <button onClick={() => deleteTask(index)} className="delete-button">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
