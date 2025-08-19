import React from 'react';
import PropTypes from 'prop-types';
import { Bar } from 'react-chartjs-2';

interface ChartProps {
  data: {
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string[]; }[];
  };
  options?: object;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={`p-4 ${className}`} role="img" aria-label="chart">
      <Bar data={data} options={options} />
    </div>
  );
};

Chart.propTypes = {
  data: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.arrayOf(PropTypes.shape({
      label: PropTypes.string.isRequired,
      data: PropTypes.arrayOf(PropTypes.number).isRequired,
      backgroundColor: PropTypes.arrayOf(PropTypes.string).isRequired
    })).isRequired
  }).isRequired,
  options: PropTypes.object,
  className: PropTypes.string
};

export default Chart;
