import React from 'react';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const AdminAnalytics = () => {
  const chartOptions = {
    chart: {
      id: 'basic-bar'
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
    }
  };

  const chartSeries = [
    {
      name: 'sales',
      data: [30, 40, 45, 50, 49, 60, 70]
    }
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <div className="mt-4">
        <Chart options={chartOptions} series={chartSeries} type="bar" height={320} />
      </div>
    </div>
  );
};

export default AdminAnalytics;