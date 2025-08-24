import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chartjs-plugin-datalabels';
import 'chart.js/auto';
import '../styles/chart.css';

interface PieChartProps {
  data: ChartData<'pie', number[], string>;
  options?: ChartOptions<'pie'>;
  isLoading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, isLoading, error }) => {
  if (isLoading) {
    return <div className="loader" role="status" aria-label="Loading pie chart">Loading...</div>;
  }

  if (error) {
    return <div className="error" role="alert">Error: {error}</div>;
  }

  return (
    <div className="chart-container" role="img" aria-label="Pie chart showing data visualization">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
