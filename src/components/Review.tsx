import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => {
  return (
    <div className="border p-4 rounded-lg">
      <div className="flex items-center">
        <strong className="text-lg">{user}</strong>
        <span className="ml-2 text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="ml-2 text-gray-400">{'☆'.repeat(5 - rating)}</span>
      </div>
      <p className="mt-2 text-gray-700">{comment}</p>
    </div>
  );
};

export default Review;
