import React from 'react';

const TaskCard = ({ task, onMarkCompleted, onDelete }) => {
  const { id, title, description, status, created_at } = task;

  // Format creation date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Get status badge class name
  const getBadgeClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'badge-pending';
      case 'In Progress':
        return 'badge-progress';
      case 'Completed':
        return 'badge-completed';
      default:
        return 'bg-secondary';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <i className="bi bi-clock-history me-1"></i>;
      case 'In Progress':
        return <i className="bi bi-play-circle me-1"></i>;
      case 'Completed':
        return <i className="bi bi-check2-all me-1"></i>;
      default:
        return null;
    }
  };

  // Get card status class
  const getCardStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-progress';
      case 'Completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  return (
    <div className={`task-card ${getCardStatusClass(status)}`}>
      <div className="d-flex justify-content-between align-items-start mb-3">
        <span className={`badge-custom ${getBadgeClass(status)}`}>
          {getStatusIcon(status)}
          {status}
        </span>
        <button 
          className="btn btn-link text-danger p-0 border-0" 
          onClick={() => onDelete(id)}
          title="Delete Task"
          aria-label="Delete Task"
        >
          <i className="bi bi-trash3-fill fs-5"></i>
        </button>
      </div>

      <h3 className="task-card-title">{title}</h3>
      <p className="task-card-desc">{description}</p>

      <div className="task-card-footer">
        <span className="task-date" title="Created date">
          <i className="bi bi-calendar3"></i>
          {formatDate(created_at)}
        </span>

        {status !== 'Completed' && (
          <button 
            className="btn btn-sm btn-primary-custom d-flex align-items-center gap-1"
            onClick={() => onMarkCompleted(id)}
            title="Mark as Completed"
          >
            <i className="bi bi-check-lg"></i>
            <span>Complete</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
