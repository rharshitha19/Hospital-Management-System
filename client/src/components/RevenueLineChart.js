/*import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function RevenueLineChart({ monthlyRevenue }) {
  const labels = monthlyRevenue.map(d => d.month);
  const data = {
    labels,
    datasets: [{
      label: 'Revenue (₹)',
      data: monthlyRevenue.map(d => d.revenue),
      borderColor: 'rgba(75,192,192,1)',
      backgroundColor: 'rgba(75,192,192,0.2)',
    }],
  };
  return (
    <div>
      <h5>Monthly Revenue Trend</h5>
      <Line data={data} options={{ maintainAspectRatio: false }} height={300} />
    </div>
  );
}*/

import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function RevenueLineChart({ data }) {
  const chartData = {
    labels: data.map(d => d.month),
    datasets: [{
      label: 'Revenue',
      data: data.map(d => d.revenue),
      fill: false,
      borderColor: '#1cc88a',
      tension: 0.1
    }]
  };

  return <Line data={chartData} />;
}

