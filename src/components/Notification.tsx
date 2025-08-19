import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const Notification: React.FC<NotificationProps> = ({ title, message, type }) => {
  const notificationColors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

  return (
    <div className={`p-4 mb-4 text-white ${notificationColors[type]} rounded-lg shadow-md`} role="alert">
      <strong className="font-bold">{title}</strong>
      <span className="block sm:inline ml-2">{message}</span>
    </div>
  );
};

export default Notification;
