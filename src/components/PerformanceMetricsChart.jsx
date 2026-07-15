import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const PerformanceMetricsChart = () => {
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Efficiency (%)',
        data: [72, 75, 78, 80, 85, 88],
        borderColor: '#36A2EB',
        backgroundColor: '#36A2EB',
        tension: 0.35,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: 'Quality Score (%)',
        data: [80, 82, 79, 85, 87, 90],
        borderColor: '#4BC0C0',
        backgroundColor: '#4BC0C0',
        tension: 0.35,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: 'Customer Satisfaction (%)',
        data: [65, 70, 74, 76, 81, 84],
        borderColor: '#FF6384',
        backgroundColor: '#FF6384',
        tension: 0.35,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Team Performance Metrics 2026',
        font: { size: 18 },
        padding: { top: 10, bottom: 20 },
      },
      legend: {
        display: true,
        position: 'top',
      },
      tooltip: {
        enabled: true,
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (context) => ` ${context.dataset.label}: ${context.parsed.y}%`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value) => `${value}%`,
        },
      },
    },
  }

  return (
    <div className="chart-box">
      <div style={{ width: '100%', height: '400px' }}>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  )
}

export default PerformanceMetricsChart