import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="spinner-container" role="status" aria-label="Loading">
      <div className="spinner"></div>
      <p className="loading-text">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;