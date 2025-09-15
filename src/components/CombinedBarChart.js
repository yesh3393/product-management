import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import '../styles/main.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function CombinedBarChart({ chartData }) {
  const data = {
    labels: chartData.map(item => item.category),
    datasets: [
      {
        label: "Product Count",
        data: chartData.map(item => item.count),
        backgroundColor: "rgba(129, 108, 255, 0.17)",
        borderColor: "#7e6af8",
        borderWidth: 2,
        borderRadius: 16,
        yAxisID: "y",
      },
      {
        label: "Average Price",
        data: chartData.map(item => item.avgPrice),
        backgroundColor: "rgba(193, 135, 255, 0.37)",
        borderColor: "#cb6af8",
        borderWidth: 2,
        borderRadius: 16,
        yAxisID: "y1",
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#7e6af8",
        bodyColor: "#222"
      }
    },
    scales: {
      x: { grid: { display: false }},
      y: { type: "linear", position: "left", min: 0, grid: { color: "#f3fefe" }, title: { display: true, text: "Count" }},
      y1: { type: "linear", position: "right", min: 0, grid: { drawOnChartArea: false }, title: { display: true, text: "Avg Price ($)" }}
    }
  };

  return (
    <div className="chart-container">
      <Bar data={data} options={options} />
    </div>
  );
}
