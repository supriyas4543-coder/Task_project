import React from 'react';

function TaskFilter({ currentFilter, onFilterChange, activeCount }) {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="filter-container">
      <span className="tasks-left">
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
      </span>
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
            type="button"
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TaskFilter;
