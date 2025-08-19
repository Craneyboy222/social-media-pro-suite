import React from 'react';
import classNames from 'classnames';

type BadgeProps = {
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
};

const Badge: React.FC<BadgeProps> = ({ text, variant = 'primary' }) => {
  const badgeClass = classNames('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', {
    'bg-blue-100 text-blue-800': variant === 'primary',
    'bg-gray-100 text-gray-800': variant === 'secondary',
    'bg-green-100 text-green-800': variant === 'success',
    'bg-red-100 text-red-800': variant === 'danger',
  });

  return <span className={badgeClass} aria-label={`Badge: ${text}`}>{text}</span>;
};

export default Badge;
