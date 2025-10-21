import { useState, useEffect } from 'react'
import './App.css'
import PerformanceChart from './components/PerformanceChart'
import Leaderboard from './components/Leaderboard'
import Header from './components/Header'

function App() {
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Simulate connection
    const timer = setTimeout(() => {
      setIsConnected(true)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app">
      <Header />

      <div className="status-bar">
        <span className={`status ${isConnected ? 'connected' : 'connecting'}`}>
          STATUS: {isConnected ? 'CONNECTED' : 'CONNECTING TO SERVER'}
        </span>
      </div>

      <div className="main-content">
        <div className="chart-section">
          <h2>AI Model Performance</h2>
          {isConnected ? (
            <PerformanceChart />
          ) : (
            <div className="loading">Loading Chart Data...</div>
          )}
        </div>

        <div className="leaderboard-section">
          <Leaderboard />
        </div>
      </div>
    </div>
  )
}

export default App
