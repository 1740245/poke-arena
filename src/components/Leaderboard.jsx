import React, { useState, useEffect } from 'react'
import './Leaderboard.css'

const Leaderboard = () => {
  const [models, setModels] = useState([])

  // Calculate mock performance data
  const calculatePerformance = () => {
    const startBalance = 10000

    return [
      {
        rank: 1,
        name: 'Claude',
        balance: 10840,
        startBalance: startBalance,
        pnl: 840,
        pnlPercent: 8.4,
        trades: 127,
        winRate: 64.2,
        color: '#7b2cbf'
      },
      {
        rank: 2,
        name: 'ChatGPT',
        balance: 10600,
        startBalance: startBalance,
        pnl: 600,
        pnlPercent: 6.0,
        trades: 143,
        winRate: 58.7,
        color: '#10b981'
      },
      {
        rank: 3,
        name: 'Grok',
        balance: 10480,
        startBalance: startBalance,
        pnl: 480,
        pnlPercent: 4.8,
        trades: 156,
        winRate: 55.1,
        color: '#00d4ff'
      },
      {
        rank: 4,
        name: 'Gemini',
        balance: 10360,
        startBalance: startBalance,
        pnl: 360,
        pnlPercent: 3.6,
        trades: 134,
        winRate: 53.4,
        color: '#f59e0b'
      }
    ].sort((a, b) => b.balance - a.balance).map((model, index) => ({
      ...model,
      rank: index + 1
    }))
  }

  useEffect(() => {
    // Initial load
    setModels(calculatePerformance())

    // Update every 5 seconds to simulate live updates
    const interval = setInterval(() => {
      setModels(calculatePerformance())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return rank
    }
  }

  return (
    <div className="leaderboard">
      <h2>LEADERBOARD</h2>
      <div className="leaderboard-table">
        <div className="table-header">
          <div className="col-rank">Rank</div>
          <div className="col-model">Model</div>
          <div className="col-balance">Balance</div>
          <div className="col-pnl">P&L</div>
          <div className="col-trades">Trades</div>
          <div className="col-winrate">Win Rate</div>
        </div>

        {models.map((model) => (
          <div key={model.name} className="table-row">
            <div className="col-rank">
              <span className="rank-badge">{getRankIcon(model.rank)}</span>
            </div>
            <div className="col-model">
              <div className="model-info">
                <span className="model-dot" style={{ backgroundColor: model.color }}></span>
                <span className="model-name">{model.name}</span>
              </div>
            </div>
            <div className="col-balance">
              <span className="balance-amount">${model.balance.toLocaleString()}</span>
            </div>
            <div className="col-pnl">
              <span className={`pnl ${model.pnl >= 0 ? 'positive' : 'negative'}`}>
                {model.pnl >= 0 ? '+' : ''}{model.pnl >= 0 ? '$' : '-$'}{Math.abs(model.pnl).toLocaleString()}
                <span className="pnl-percent">({model.pnlPercent >= 0 ? '+' : ''}{model.pnlPercent.toFixed(1)}%)</span>
              </span>
            </div>
            <div className="col-trades">
              <span className="trades-count">{model.trades}</span>
            </div>
            <div className="col-winrate">
              <div className="winrate-container">
                <span className="winrate-text">{model.winRate.toFixed(1)}%</span>
                <div className="winrate-bar">
                  <div
                    className="winrate-fill"
                    style={{
                      width: `${model.winRate}%`,
                      backgroundColor: model.color
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Leaderboard
