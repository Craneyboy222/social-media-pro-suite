import React from 'react';
import PropTypes from 'prop-types';

type VideoProps = {
  src: string;
  poster?: string;
  controls?: boolean;
  className?: string;
};

const Video: React.FC<VideoProps> = ({ src, poster, controls = true, className }) => {
  return (
    <video
      className={`w-full ${className}`}
      controls={controls}
      poster={poster}
      aria-label="video player"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string,
  controls: PropTypes.bool,
  className: PropTypes.string
};

export default Video;
