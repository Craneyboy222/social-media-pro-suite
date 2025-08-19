import React from 'react';
import classNames from 'classnames';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  const sizeClass = classNames({
    'w-8 h-8': size === 'small',
    'w-12 h-12': size === 'medium',
    'w-16 h-16': size === 'large',
  });

  return (
    <img
      src={src}
      alt={alt}
      className={`${sizeClass} rounded-full border border-gray-300 object-cover`}
      aria-label={alt}
    />
  );
};

export default Avatar;
