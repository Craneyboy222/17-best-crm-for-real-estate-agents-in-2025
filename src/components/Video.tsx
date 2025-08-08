import React from 'react';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className = '', controls = true }) => {
  return (
    <video src={src} className={`w-full ${className}`} controls={controls} aria-label="Video player">
      Your browser does not support the video tag.
    </video>
  );
};

export default Video;