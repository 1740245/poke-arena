import { useState, useEffect } from 'react'
import './App.css'
import PerformanceChart from './components/PerformanceChart'
import Leaderboard from './components/Leaderboard'
import Header from './components/Header'
import CryptoTicker from './components/CryptoTicker'
import DataTabs from './components/DataTabs'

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
      <CryptoTicker />

      <div className="main-content">
        <div className="primary-section">
          <div className="status-bar">
            <span className={`status ${isConnected ? 'connected' : 'connecting'}`}>
              STATUS: {isConnected ? 'CONNECTED TO SERVER' : 'CONNECTING TO SERVER'}
            </span>
          </div>

          {isConnected ? (
            <>
              <PerformanceChart />
              <DataTabs />
            </>
          ) : (
            <div className="loading">Loading Chart Data...</div>
          )}
        </div>

        <div className="sidebar-section">
          <Leaderboard />
        </div>
      </div>
    </div>
  )
}

export default App
