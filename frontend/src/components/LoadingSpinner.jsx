import React from 'react';

const LoadingSpinner = ({ message = 'Loading tasks...' }) => {
  return (
    <div className="spinner-container">
      <div className="spinner-border spinner-custom mb-3" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-secondary fw-semibold">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
