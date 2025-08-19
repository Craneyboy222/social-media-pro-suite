import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';

type ImageProps = {
  src: string;
  alt: string;
  className?: string;
};

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  return (
    <>
      {hasError ? (
        <div className="text-red-500" role="alert">Image failed to load.</div>
      ) : (
        <img
          className={`object-cover ${className}`}
          src={src}
          alt={alt}
          onError={handleError}
          aria-label={alt}
        />
      )}
    </>
  );
};

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string
};

export default Image;
