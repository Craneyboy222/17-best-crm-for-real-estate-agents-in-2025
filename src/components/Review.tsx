import React from 'react';

interface ReviewProps {
  rating: number;
  maxRating?: number;
  reviewText: string;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5, reviewText }) => {
  const stars = Array.from({ length: maxRating }, (_, i) => (
    <span key={i} className={i < rating ? 'text-yellow-500' : 'text-gray-300'}>&#9733;</span>
  ));

  return (
    <div className="flex items-center space-x-2">
      <div className="flex">{stars}</div>
      <p className="text-sm text-gray-600">{reviewText}</p>
    </div>
  );
};

export default Review;
