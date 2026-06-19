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
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'alphabetical'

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
      await updateTaskStatus(id, 'Completed');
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

  // Statistics calculations
  const totalCount = tasks.length;
  const pendingCount = tasks.filter(t => t.status === 'Pending').length;
  const progressCount = tasks.filter(t => t.status === 'In Progress').length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;

  // Filter & Sort tasks logic
  const filteredAndSortedTasks = tasks
    .filter(task => {
      // Status filter
      if (filter !== 'All' && task.status !== filter) return false;
      
      // Search query filter
      const query = searchQuery.toLowerCase().trim();
      if (query === '') return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.created_at) - new Date(a.created_at);
      } else if (sortBy === 'oldest') {
        return new Date(a.created_at) - new Date(b.created_at);
      } else if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  return (
    <div className="container py-5">
      {/* Dashboard Header */}
      <div className="mb-5">
        <h1 className="fw-extrabold mb-1">Your Tasks</h1>
        <p className="text-secondary mb-0">Manage, prioritize, and track your daily engineering items.</p>
      </div>

      {/* Dashboard Statistics Cards */}
      <div className="row g-3 mb-5">
        {/* Total Tasks */}
        <div className="col-6 col-lg-3">
          <div className="p-3 rounded-4 border shadow-sm d-flex align-items-center gap-3" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-color)', width: '48px', height: '48px' }}>
              <i className="bi bi-list-task fs-4"></i>
            </div>
            <div>
              <div className="text-secondary small fw-semibold">Total Tasks</div>
              <div className="fs-3 fw-bold" style={{ color: 'var(--text-primary)' }}>{totalCount}</div>
            </div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="col-6 col-lg-3">
          <div className="p-3 rounded-4 border shadow-sm d-flex align-items-center gap-3" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--pending-bg)', color: 'var(--pending-text)', width: '48px', height: '48px' }}>
              <i className="bi bi-clock-history fs-4"></i>
            </div>
            <div>
              <div className="text-secondary small fw-semibold">Pending</div>
              <div className="fs-3 fw-bold" style={{ color: 'var(--text-primary)' }}>{pendingCount}</div>
            </div>
          </div>
        </div>

        {/* In Progress Tasks */}
        <div className="col-6 col-lg-3">
          <div className="p-3 rounded-4 border shadow-sm d-flex align-items-center gap-3" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--progress-bg)', color: 'var(--progress-text)', width: '48px', height: '48px' }}>
              <i className="bi bi-play-circle fs-4"></i>
            </div>
            <div>
              <div className="text-secondary small fw-semibold">In Progress</div>
              <div className="fs-3 fw-bold" style={{ color: 'var(--text-primary)' }}>{progressCount}</div>
            </div>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="col-6 col-lg-3">
          <div className="p-3 rounded-4 border shadow-sm d-flex align-items-center gap-3" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--completed-bg)', color: 'var(--completed-text)', width: '48px', height: '48px' }}>
              <i className="bi bi-check2-all fs-4"></i>
            </div>
            <div>
              <div className="text-secondary small fw-semibold">Completed</div>
              <div className="fs-3 fw-bold" style={{ color: 'var(--text-primary)' }}>{completedCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Actions Row (Filters, Search & Sort) */}
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
        {/* Filter Tabs */}
        <div className="d-flex flex-wrap gap-2">
          {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
            <button
              key={status}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => {
                setFilter(status);
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="d-flex flex-column flex-sm-row gap-2 align-items-sm-center">
          {/* Search box */}
          <div className="position-relative flex-grow-1">
            <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-secondary">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control form-control-custom ps-5"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ minWidth: '240px' }}
            />
            {searchQuery && (
              <button 
                className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 py-0 text-secondary border-0"
                onClick={() => setSearchQuery('')}
                style={{ outline: 'none', boxShadow: 'none' }}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>

          {/* Sort selection */}
          <div className="d-flex align-items-center gap-2">
            <span className="text-secondary small fw-semibold text-nowrap">Sort by:</span>
            <select
              className="form-select form-control-custom py-1 px-3"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ width: '160px' }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Conditional States */}
      {loading && <LoadingSpinner message="Fetching tasks from server..." />}
      
      {error && <ErrorAlert message={error} onRetry={fetchTasks} />}

      {!loading && !error && (
        <>
          {filteredAndSortedTasks.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-inbox empty-state-icon"></i>
              <h4 className="fw-bold text-primary mb-2">No Tasks Found</h4>
              <p className="mb-0 text-secondary">
                {searchQuery 
                  ? `No search results for "${searchQuery}".`
                  : filter === 'All' 
                    ? "You haven't created any tasks yet. Click 'Add Task' to get started!" 
                    : `No tasks match the filter "${filter}".`}
              </p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {filteredAndSortedTasks.map((task) => (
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
