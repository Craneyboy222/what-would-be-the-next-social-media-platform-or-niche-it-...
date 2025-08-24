import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {Array.from({ length: maxRating }, (_, index) => (
        <FaStar
          key={index}
          className={`cursor-pointer ${index < rating ? 'text-yellow-400' : 'text-gray-400'}`}
          onClick={() => handleRating(index + 1)}
        />
      ))}
    </div>
  );
};

export default Rating;