import React from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 12, className = '' }) => {
  const mapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;

  return (
    <iframe
      src={mapSrc}
      className={`w-full h-64 ${className}`}
      frameBorder="0"
      aria-label="Map"
      allowFullScreen
    ></iframe>
  );
};

export default Map;