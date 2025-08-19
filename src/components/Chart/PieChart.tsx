import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useWindowSize } from '@react-hook/window-size';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  const [width] = useWindowSize();

  return (
    <div role="img" aria-label="Pie chart displaying analytics data">
      <Pie
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: width > 768 ? 'right' : 'bottom'
            },
            tooltip: {
              callbacks: {
                label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw} %`
              }
            }
          },
          ...options
        }}
      />
    </div>
  );
};

export default PieChart;
