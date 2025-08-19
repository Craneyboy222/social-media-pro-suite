import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  return (
    <div role="img" aria-label="Area chart displaying analytics data">
      <Line
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'bottom'
            },
            tooltip: {
              callbacks: {
                label: (tooltipItem) => `${tooltipItem.dataset.label}: ${tooltipItem.raw}`
              }
            }
          },
          elements: {
            line: {
              tension: 0.4,
              fill: true
            }
          },
          ...options
        }}
      />
    </div>
  );
};

export default AreaChart;
