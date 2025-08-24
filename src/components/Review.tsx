import React, { useState } from 'react';

interface ReviewProps {
  user: string;
  content: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ user, content, rating }) => {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  return (
    <div className="bg-gray-50 p-4 rounded-md">
      <div className="flex items-center mb-2">
        <span className="font-bold mr-2">{user}</span>
        {[1, 2, 3, 4, 5].map(star => (
          <svg
            key={star}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(null)}
            className={`w-5 h-5 ${
              star <= (hoveredRating ?? rating) ? 'text-yellow-500' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.388 2.466a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.388-2.466a1 1 0 00-1.175 0l-3.388 2.466c-.785.57-1.84-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.342 9.397c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.951-.69l1.286-3.97z" />
          </svg>
        ))}
      </div>
      <p>{content}</p>
    </div>
  );
};

export default Review;
