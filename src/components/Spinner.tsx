import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div
      role="status"
      className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"
      aria-label="Loading"
    ></div>
  );
};

export default Spinner;
