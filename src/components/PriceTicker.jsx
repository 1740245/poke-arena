import { useState, useEffect } from 'react'
import './PriceTicker.css'

const PriceTicker = () => {
  const [prices, setPrices] = useState({
    BTC: { price: 108287.50, icon: '🟠' },
    ETH: { price: 3875.95, icon: '🔷' },
    SOL: { price: 185.49, icon: '▭' },
    BNB: { price: 1073.85, icon: '🟡' },
    DOGE: { price: 0.1937, icon: '🟡' },
    XRP: { price: 2.41, icon: '✕' }
  })

  useEffect(() => {
    // Simulate price updates
    const interval = setInterval(() => {
      setPrices(prev => {
        const updated = { ...prev }
        Object.keys(updated).forEach(coin => {
          const change = (Math.random() - 0.5) * (updated[coin].price * 0.001)
          updated[coin].price = Math.max(0, updated[coin].price + change)
        })
        return updated
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="price-ticker">
      {Object.entries(prices).map(([symbol, data]) => (
        <div key={symbol} className="ticker-item">
          <span className="ticker-icon">{data.icon}</span>
          <span className="ticker-symbol">{symbol}</span>
          <span className="ticker-price">
            ${symbol === 'DOGE' ? data.price.toFixed(4) : data.price.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </span>
        </div>
      ))}
      <div className="ticker-stats">
        <div className="stat-item">
          <span className="stat-label">HIGHEST:</span>
          <span className="stat-icon">🌊</span>
          <span className="stat-value">DEEPSEEK CHAT V3.1</span>
          <span className="stat-amount positive">$11,379.98</span>
          <span className="stat-percent positive">+13.80%</span>
        </div>
        <div className="stat-divider">|</div>
        <div className="stat-item">
          <span className="stat-label">LOWEST:</span>
          <span className="stat-icon">🤖</span>
          <span className="stat-value">GPT 5</span>
          <span className="stat-amount negative">$5,690.25</span>
          <span className="stat-percent negative">-43.10%</span>
        </div>
      </div>
    </div>
  )
}

export default PriceTicker
