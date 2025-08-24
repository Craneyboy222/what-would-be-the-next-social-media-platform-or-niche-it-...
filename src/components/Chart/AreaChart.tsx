import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chartjs-plugin-datalabels';
import 'chart.js/auto';
import '../styles/chart.css';

interface AreaChartProps {
  data: ChartData<'line', number[], string>;
  options?: ChartOptions<'line'>;
  isLoading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, isLoading, error }) => {
  if (isLoading) {
    return <div className="loader" role="status" aria-label="Loading area chart">Loading...</div>;
  }

  if (error) {
    return <div className="error" role="alert">Error: {error}</div>;
  }

  return (
    <div className="chart-container" role="img" aria-label="Area chart showing data trends">
      <Line data={data} options={options} />
    </div>
  );
};

export default AreaChart;
