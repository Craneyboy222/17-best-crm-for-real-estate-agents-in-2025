import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../LoadingSpinner';
import ErrorMessage from '../ErrorMessage';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  isLoading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, isLoading, error }) => {
  const [chartData, setChartData] = useState<ChartData<'line'>>(data);

  useEffect(() => {
    setChartData(data);
  }, [data]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div aria-label="Area Chart" role="img">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default AreaChart;