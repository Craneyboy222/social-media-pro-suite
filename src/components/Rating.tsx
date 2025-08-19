import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  totalStars?: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="rating">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <FaStar
            key={index}
            className={`star ${starValue <= rating ? 'active' : ''}`}
            onClick={() => handleRating(starValue)}
          />
        );
      })}
    </div>
  );
};

export default Rating;