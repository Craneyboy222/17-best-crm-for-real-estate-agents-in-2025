import React from 'react';

interface NotificationProps {
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, type, onClose }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`p-4 mb-4 text-sm rounded-lg shadow-md flex justify-between items-center ${type === 'success' ? 'bg-green-100 text-green-800' : type === 'info' ? 'bg-blue-100 text-blue-800' : type === 'warning' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}
    >
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-lg font-bold" aria-label="Close notification">&times;</button>
    </div>
  );
};

export default Notification;
