import { useState } from 'react'
import './TradingPanel.css'

const TradingPanel = () => {
  const [selectedModel, setSelectedModel] = useState('ALL MODELS')

  const positions = [
    { side: 'LONG', coin: 'XRP', leverage: '8X', notional: '$12,468', exitPlan: 'VIEW', unrealizedPnl: '$575.01', positive: true },
    { side: 'LONG', coin: 'ETH', leverage: '15X', notional: '$22,597', exitPlan: 'VIEW', unrealizedPnl: '$81.33', positive: true },
  ]

  const models = ['ALL MODELS', 'CLAUDE SONNET 4.5', 'DEEPSEEK CHAT V3.1', 'GPT 5', 'GROK 4']

  return (
    <div className="trading-panel">
      <div className="panel-header">
        <h3>POSITIONS</h3>
      </div>

      <div className="panel-content">
        <div className="filter-section">
          <label>FILTER:</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="model-filter"
          >
            {models.map(model => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>

        <div className="positions-container">
            <div className="model-section">
              <div className="model-header">
                <span className="model-icon">🔥</span>
                <span className="model-name">CLAUDE SONNET 4.5</span>
                <span className="total-pnl positive">TOTAL UNREALIZED P&L: $656.34</span>
              </div>

              <div className="positions-table">
                <div className="table-header">
                  <div className="col">SIDE</div>
                  <div className="col">COIN</div>
                  <div className="col">LEVERAGE</div>
                  <div className="col">NOTIONAL</div>
                  <div className="col">EXIT PLAN</div>
                  <div className="col">UNREAL P&L</div>
                </div>

                {positions.map((pos, idx) => (
                  <div key={idx} className="table-row">
                    <div className="col side">{pos.side}</div>
                    <div className="col coin">
                      <span className="coin-icon">✕</span>
                      {pos.coin}
                    </div>
                    <div className="col">{pos.leverage}</div>
                    <div className="col notional">{pos.notional}</div>
                    <div className="col">
                      <button className="view-btn">{pos.exitPlan}</button>
                    </div>
                    <div className={`col pnl ${pos.positive ? 'positive' : 'negative'}`}>
                      {pos.unrealizedPnl}
                    </div>
                  </div>
                ))}
              </div>

              <div className="cash-available">
                AVAILABLE CASH: <span className="cash-amount">$7,386.06</span>
              </div>
            </div>

            <div className="model-section">
              <div className="model-header">
                <span className="model-icon">🌊</span>
                <span className="model-name">DEEPSEEK CHAT V3.1</span>
                <span className="total-pnl positive">TOTAL UNREALIZED P&L: $561.19</span>
              </div>

              <div className="positions-table">
                <div className="table-header">
                  <div className="col">SIDE</div>
                  <div className="col">COIN</div>
                  <div className="col">LEVERAGE</div>
                  <div className="col">NOTIONAL</div>
                  <div className="col">EXIT PLAN</div>
                  <div className="col">UNREAL P&L</div>
                </div>

                <div className="table-row">
                  <div className="col side">LONG</div>
                  <div className="col coin">
                    <span className="coin-icon">✕</span>
                    XRP
                  </div>
                  <div className="col">10X</div>
                  <div className="col notional">$8,552</div>
                  <div className="col">
                    <button className="view-btn">VIEW</button>
                  </div>
                  <div className="col pnl negative">-$183.93</div>
                </div>
              </div>

              <div className="cash-available">
                AVAILABLE CASH: <span className="cash-amount">$4,927.64</span>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default TradingPanel
