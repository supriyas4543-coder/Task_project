import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, currentFilter, onToggleCompleted, onDeleteTask }) {
  if (tasks.length === 0) {
    let emptyEmoji = '✨';
    let emptyTitle = 'No Tasks Found';
    let emptyDesc = 'Start by adding a new task to your list.';

    if (currentFilter === 'all') {
      emptyEmoji = '📝';
      emptyTitle = 'Your list is empty';
      emptyDesc = 'Add a new task above to get started on your goals!';
    } else if (currentFilter === 'active') {
      emptyEmoji = '🎉';
      emptyTitle = 'All tasks completed';
      emptyDesc = 'You do not have any active tasks. Nice job!';
    } else if (currentFilter === 'completed') {
      emptyEmoji = '⏳';
      emptyTitle = 'No completed tasks';
      emptyDesc = 'Tasks you complete will show up here. Keep going!';
    }

    return (
      <div className="empty-state">
        <span className="empty-icon" role="img" aria-label="empty list status icon">{emptyEmoji}</span>
        <h3 className="empty-title">{emptyTitle}</h3>
        <p className="empty-desc">{emptyDesc}</p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleCompleted={onToggleCompleted}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
