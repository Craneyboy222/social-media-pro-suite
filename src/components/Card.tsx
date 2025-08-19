import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg">
      <div className="bg-gray-200 p-4 font-bold">{title}</div>
      <div className="p-4">{children}</div>
    </div>
  );
};

export default Card;