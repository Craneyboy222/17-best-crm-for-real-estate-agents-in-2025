import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';

interface ChartProps {
  data: any;
  options?: ChartOptions;
}

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return (
    <div className="w-full h-64">
      <Line data={data} options={options} aria-label="Line chart" />
    </div>
  );
};

export default Chart;