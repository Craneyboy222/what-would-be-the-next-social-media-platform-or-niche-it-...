import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
  change: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, change }) => {
  const isPositive = change > 0;
  return (
    <div className="metric flex items-center">
      <div className="flex-shrink-0">
        <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
        <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
      </div>
      <div className={`ml-5 flex items-baseline text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        <span>{isPositive ? '+' : ''}{change}%</span>
      </div>
    </div>
  );
};

export default Metric;