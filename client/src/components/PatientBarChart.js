/*import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function PatientBarChart({ monthlyCount }) {
  const labels = monthlyCount.map(d => d.month); 
  const data = {
    labels,
    datasets: [{
      label: 'Patients per Month',
      data: monthlyCount.map(d => d.count),
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
    }],
  };
  return (
    <div>
      <h5>Monthly Patient Intake</h5>
      <Bar data={data} options={{ maintainAspectRatio: false }} height={300} />
    </div>
  );
}*/

import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function PatientBarChart({ data }) {
  const chartData = {
    labels: data.map(d => d.month),
    datasets: [{
      label: 'Patients',
      data: data.map(d => d.count),
      backgroundColor: '#4e73df'
    }]
  };

  return <Bar data={chartData} />;
}

