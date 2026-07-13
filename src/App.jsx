import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  // Lazy state initialization to read from localStorage only on initial render
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
      return [];
    }
  });

  const [filter, setFilter] = useState('all');

  // Synchronize tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
    }
  }, [tasks]);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(), // Reliable unique ID
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const handleToggleCompleted = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleFilterChange = (selectedFilter) => {
    setFilter(selectedFilter);
  };

  // Filter tasks based on current filter state
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Count active tasks for filter summary
  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <main className="app-container">
      <header className="app-header">
        <h1 className="app-title">
          <span>Task Tracker</span>
        </h1>
        <p className="app-subtitle">Stay organized and get things done</p>
      </header>
      <section className="app-card">
        <TaskForm onAddTask={handleAddTask} />
        <TaskFilter
          currentFilter={filter}
          onFilterChange={handleFilterChange}
          activeCount={activeCount}
        />
        <TaskList
          tasks={filteredTasks}
          currentFilter={filter}
          onToggleCompleted={handleToggleCompleted}
          onDeleteTask={handleDeleteTask}
        />
      </section>
    </main>
  );
}

export default App;
