import React from 'react';

interface RatingProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, max, onChange }) => {
  return (
    <div className="rating">
      {[...Array(max)].map((_, index) => (
        <button
          key={index}
          onClick={() => onChange(index + 1)}
          className={`star ${index < value ? 'filled' : ''}`}
          aria-label={`Rate ${index + 1} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;