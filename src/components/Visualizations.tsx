"use client";

import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

interface Props {
  data: any[];
  analysis: any;
}

export default function Visualizations({ data, analysis }: Props) {
  if (!analysis) return null;

  const labels = data.map((item) => item.label || "Item"); // Assume data has 'label' and 'value'
  const values = data.map((item) => item.value || 0);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Data Values",
        data: values,
        backgroundColor: "rgba(75,192,192,0.4)",
        borderColor: "rgba(75,192,192,1)",
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div>
        <h2 className="text-xl font-bold mb-2">Bar Chart</h2>
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>
      <div>
        <h2 className="text-xl font-bold mb-2">Line Chart (Trends)</h2>
        <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>
    </div>
  );
}