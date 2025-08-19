import React from 'react';
import Metric from './Metric';

interface StatsProps {
  data: { label: string; value: number; }[];
}

const Stats: React.FC<StatsProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((metric, index) => (
        <Metric key={index} label={metric.label} value={metric.value} />
      ))}
    </div>
  );
};

export default Stats;
