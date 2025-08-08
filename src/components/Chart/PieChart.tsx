import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../LoadingSpinner';
import ErrorMessage from '../ErrorMessage';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  isLoading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, isLoading, error }) => {
  const [chartData, setChartData] = useState<ChartData<'pie'>>(data);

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
    <div aria-label="Pie Chart" role="img">
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default PieChart;