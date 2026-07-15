import React from 'react'
import SalesBarChart from './components/SalesBarChart'
import PerformanceMetricsChart from './components/PerformanceMetricsChart'

const App = () => {
  return (
    <div className="app-container">
      <div className="dashboard-header">
        <div className="dashboard-title">Dashboard</div>
      </div>
      <div className="chart-wrapper">
        <SalesBarChart />
      </div>
      <div className="chart-wrapper">
        <PerformanceMetricsChart />
      </div>
    </div>
  )
}

export default App