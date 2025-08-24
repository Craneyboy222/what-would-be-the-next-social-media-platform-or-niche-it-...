import React from 'react';

interface ProgressProps {
  value: number;
  max?: number;
}

const Progress: React.FC<ProgressProps> = ({ value, max = 100 }) => {
  const percentage = (value / max) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full">
      <div
        className="bg-blue-600 text-xs leading-none py-1 text-center text-white rounded-full"
        style={{ width: `${percentage}%` }}
      >
        {percentage.toFixed(0)}%
      </div>
    </div>
  );
};

export default Progress;
