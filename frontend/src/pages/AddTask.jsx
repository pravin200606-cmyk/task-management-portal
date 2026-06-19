import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';

const AddTask = () => {
  const navigate = useNavigate();

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  // Interaction and API states
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Real-time validation helper
  const validateForm = () => {
    const tempErrors = {};
    if (!title.trim()) {
      tempErrors.title = 'Task title is required.';
    }
    if (!description.trim()) {
      tempErrors.description = 'Description is required.';
    } else if (description.trim().length < 20) {
      tempErrors.description = 'Description must be at least 20 characters long.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);
    setSuccessMessage(null);

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      await createTask({
        title: title.trim(),
        description: description.trim(),
        status
      });

      setSuccessMessage('Task created successfully! Redirecting...');
      // Clear form
      setTitle('');
      setDescription('');
      setStatus('Pending');

      // Redirect to Dashboard after 1.5s
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      setApiError(err.message || 'Failed to create task.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          
          <div className="d-flex align-items-center gap-2 mb-4">
            <button 
              className="btn btn-outline-custom p-2 rounded-circle d-inline-flex align-items-center justify-content-center" 
              onClick={() => navigate('/')}
              style={{ width: '40px', height: '40px' }}
              title="Go Back"
            >
              <i className="bi bi-arrow-left"></i>
            </button>
            <h1 className="fw-extrabold mb-0 fs-3">Create New Task</h1>
          </div>

          <div className="form-card">
            {/* API Success Notification */}
            {successMessage && (
              <div className="alert alert-success d-flex align-items-center gap-2 border-0 rounded-3 mb-4 shadow-sm" role="alert">
                <i className="bi bi-check-circle-fill"></i>
                <div>{successMessage}</div>
              </div>
            )}

            {/* API Error Notification */}
            {apiError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 border-0 rounded-3 mb-4 shadow-sm" role="alert">
                <i className="bi bi-exclamation-octagon-fill"></i>
                <div>{apiError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              
              {/* Task Title */}
              <div className="mb-4">
                <label htmlFor="taskTitle" className="form-label form-label-custom">
                  Task Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  id="taskTitle"
                  className={`form-control form-control-custom ${errors.title ? 'is-invalid' : ''}`}
                  placeholder="Enter a short, descriptive title"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) validateForm(); // Clear error in real time
                  }}
                  disabled={submitting}
                  required
                />
                {errors.title && (
                  <div className="invalid-feedback-custom">{errors.title}</div>
                )}
              </div>

              {/* Description */}
              <div className="mb-4">
                <label htmlFor="taskDesc" className="form-label form-label-custom">
                  Description <span className="text-danger">*</span>
                </label>
                <textarea
                  id="taskDesc"
                  rows="4"
                  className={`form-control form-control-custom ${errors.description ? 'is-invalid' : ''}`}
                  placeholder="Provide detailed information about the task (minimum 20 characters)..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description) validateForm(); // Clear/adjust error in real time
                  }}
                  disabled={submitting}
                  required
                ></textarea>
                <div className="d-flex justify-content-between mt-1">
                  {errors.description ? (
                    <div className="invalid-feedback-custom">{errors.description}</div>
                  ) : (
                    <span className="text-muted small">Minimum 20 characters required.</span>
                  )}
                  <span className={`small ${description.trim().length >= 20 ? 'text-success' : 'text-muted'}`}>
                    {description.trim().length} characters
                  </span>
                </div>
              </div>

              {/* Status Dropdown */}
              <div className="mb-5">
                <label htmlFor="taskStatus" className="form-label form-label-custom">
                  Initial Status
                </label>
                <select
                  id="taskStatus"
                  className="form-select form-control-custom"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  disabled={submitting}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>

              {/* Form Action Buttons */}
              <div className="d-flex flex-column flex-sm-row justify-content-end gap-3">
                <button
                  type="button"
                  className="btn btn-outline-custom"
                  onClick={() => navigate('/')}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary-custom d-flex align-items-center justify-content-center gap-2"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <i className="bi bi-plus-lg"></i>
                      <span>Create Task</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddTask;
