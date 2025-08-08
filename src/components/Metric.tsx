import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <div className="metric">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
};

export default Metric;