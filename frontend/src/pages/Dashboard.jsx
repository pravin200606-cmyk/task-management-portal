import React, { useState, useEffect } from 'react';
import { getTasks, updateTaskStatus, deleteTask } from '../services/api';
import TaskCard from '../components/TaskCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All'); // 'All' | 'Pending' | 'In Progress' | 'Completed'

  // Fetch tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle Mark completed
  const handleMarkCompleted = async (id) => {
    try {
      const updatedTask = await updateTaskStatus(id, 'Completed');
      // Update local state
      setTasks(prevTasks => 
        prevTasks.map(task => task.id === id ? { ...task, status: 'Completed' } : task)
      );
    } catch (err) {
      alert(`Failed to complete task: ${err.message}`);
    }
  };

  // Handle Delete task
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        // Remove from local state
        setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
      } catch (err) {
        alert(`Failed to delete task: ${err.message}`);
      }
    }
  };

  // Filter tasks logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  return (
    <div className="container py-5">
      {/* Dashboard Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-5">
        <div>
          <h1 className="fw-extrabold mb-1">Your Tasks</h1>
          <p className="text-secondary mb-0">Manage, prioritize, and track your daily engineering items.</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-secondary px-3 py-2 rounded-pill fw-semibold">
            Total: {tasks.length}
          </span>
          <span className="badge bg-success px-3 py-2 rounded-pill fw-semibold">
            Completed: {tasks.filter(t => t.status === 'Completed').length}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
          <button
            key={status}
            className={`filter-btn ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Conditional States */}
      {loading && <LoadingSpinner message="Fetching tasks from server..." />}
      
      {error && <ErrorAlert message={error} onRetry={fetchTasks} />}

      {!loading && !error && (
        <>
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-inbox empty-state-icon"></i>
              <h4 className="fw-bold text-primary mb-2">No Tasks Found</h4>
              <p className="mb-0">
                {filter === 'All' 
                  ? "You haven't created any tasks yet. Click 'Add Task' to get started!" 
                  : `No tasks match the filter "${filter}".`}
              </p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {filteredTasks.map((task) => (
                <div key={task.id} className="col">
                  <TaskCard
                    task={task}
                    onMarkCompleted={handleMarkCompleted}
                    onDelete={handleDeleteTask}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
