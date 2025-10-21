import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import PriceTicker from './components/PriceTicker'
import ChartSection from './components/ChartSection'
import TradingPanel from './components/TradingPanel'
import ModelCards from './components/ModelCards'

function App() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('ALL')

  return (
    <div className="app">
      <Header />
      <PriceTicker />

      <div className="main-layout">
        <div className="chart-area">
          <div className="chart-header">
            <h2>TOTAL ACCOUNT VALUE</h2>
            <div className="timeframe-selector">
              <button
                className={selectedTimeframe === 'ALL' ? 'active' : ''}
                onClick={() => setSelectedTimeframe('ALL')}
              >
                ALL
              </button>
              <button
                className={selectedTimeframe === '72H' ? 'active' : ''}
                onClick={() => setSelectedTimeframe('72H')}
              >
                72H
              </button>
            </div>
          </div>
          <ChartSection timeframe={selectedTimeframe} />
        </div>

        <div className="trading-panel">
          <TradingPanel />
        </div>
      </div>

      <ModelCards />
    </div>
  )
}

export default App
