import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="border-l-2 border-gray-300 pl-4">
      {items.map((item, index) => (
        <div key={index} className="mb-8">
          <div className="flex items-center">
            <div className="bg-blue-500 w-3 h-3 rounded-full -ml-5"></div>
            <h3 className="text-lg font-semibold ml-2">{item.title}</h3>
          </div>
          <div className="text-sm text-gray-500 ml-6">{item.date}</div>
          <p className="ml-6">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
