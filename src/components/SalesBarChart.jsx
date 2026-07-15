import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const formatINR = (value) =>
  '₹' + Number(value).toLocaleString('en-IN')

const SalesBarChart = () => {
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Sales (in ₹ Lakhs)',
        data: [12, 19, 8, 15, 22, 18],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
        ],
        borderColor: [
          '#E5476F',
          '#2C8BCB',
          '#E6B94D',
          '#3BA9A9',
          '#8552E5',
          '#E68A36',
        ],
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Monthly Sales Report 2026',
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
          label: (context) =>
            `${context.dataset.label}: ${formatINR(context.parsed.y)}L`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatINR(value) + 'L',
        },
      },
    },
  }

  return (
    <div className="chart-box">
      <div style={{ width: '100%', height: '400px' }}>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  )
}

export default SalesBarChart