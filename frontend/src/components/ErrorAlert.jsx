import React from 'react';

const ErrorAlert = ({ message, onRetry }) => {
  return (
    <div className="alert alert-danger d-flex align-items-center justify-content-between p-4 border-0 rounded-4 shadow-sm" role="alert">
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-exclamation-triangle-fill fs-3 text-danger"></i>
        <div>
          <h5 className="alert-heading fw-bold mb-1">Error Occurred</h5>
          <p className="mb-0 text-muted">{message || 'An unexpected error has occurred.'}</p>
        </div>
      </div>
      {onRetry && (
        <button 
          className="btn btn-danger btn-sm px-3 rounded-pill fw-bold" 
          onClick={onRetry}
        >
          <i className="bi bi-arrow-clockwise me-1"></i> Retry
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
