import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const alertClasses = classNames(
    'p-4 mb-4 text-sm rounded-lg',
    {
      'bg-green-100 text-green-700': type === 'success',
      'bg-red-100 text-red-700': type === 'error',
      'bg-yellow-100 text-yellow-700': type === 'warning',
      'bg-blue-100 text-blue-700': type === 'info',
    }
  );

  return (
    <div className={alertClasses} role="alert">
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="ml-4 font-bold"
          aria-label="Close"
          onClick={onClose}
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
