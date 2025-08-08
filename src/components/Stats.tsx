import React from 'react';

interface StatsProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}

const Stats: React.FC<StatsProps> = ({ label, value, icon }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg flex items-center">
      <div className="p-3 bg-blue-500 text-white rounded-full">
        {icon}
      </div>
      <div className="ml-4">
        <div className="text-lg font-semibold text-gray-900">{value}</div>
        <div className="text-sm font-medium text-gray-500">{label}</div>
      </div>
    </div>
  );
};

export default Stats;