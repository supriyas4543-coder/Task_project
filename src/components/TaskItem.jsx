import React from 'react';

function TaskItem({ task, onToggleCompleted, onDeleteTask }) {
  return (
    <li className="task-item">
      <div 
        className={`task-item-content ${task.completed ? 'completed' : ''}`}
        onClick={() => onToggleCompleted(task.id)}
        role="checkbox"
        aria-checked={task.completed}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleCompleted(task.id);
          }
        }}
      >
        <div className="custom-checkbox"></div>
        <span className="task-text">{task.text}</span>
      </div>
      <button 
        type="button" 
        className="task-delete-btn" 
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete task: ${task.text}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
        </svg>
      </button>
    </li>
  );
}

export default TaskItem;
