import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={classNames(
        'p-4 rounded-md shadow-md flex items-center justify-between',
        {
          'bg-green-100 text-green-800': type === 'success',
          'bg-blue-100 text-blue-800': type === 'info',
          'bg-yellow-100 text-yellow-800': type === 'warning',
          'bg-red-100 text-red-800': type === 'error'
        }
      )}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close alert"
          className="ml-4 text-lg font-bold"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
