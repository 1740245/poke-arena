import React, { useState, useEffect } from 'react'
import './CryptoTicker.css'

const CryptoTicker = () => {
  const [prices, setPrices] = useState({
    BTC: 95000.00,
    ETH: 3500.00,
    SOL: 180.00,
    BNB: 600.00,
    DOGE: 0.35,
    XRP: 0.50
  })

  useEffect(() => {
    // Simulate price updates
    const interval = setInterval(() => {
      setPrices(prev => ({
        BTC: prev.BTC + (Math.random() - 0.5) * 100,
        ETH: prev.ETH + (Math.random() - 0.5) * 10,
        SOL: prev.SOL + (Math.random() - 0.5) * 2,
        BNB: prev.BNB + (Math.random() - 0.5) * 5,
        DOGE: prev.DOGE + (Math.random() - 0.5) * 0.01,
        XRP: prev.XRP + (Math.random() - 0.5) * 0.01
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (symbol, price) => {
    if (symbol === 'BTC' || symbol === 'ETH' || symbol === 'BNB' || symbol === 'SOL') {
      return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }
    return price.toFixed(2)
  }

  const tickerItems = [
    { symbol: 'BTC', name: 'Bitcoin' },
    { symbol: 'ETH', name: 'Ethereum' },
    { symbol: 'SOL', name: 'Solana' },
    { symbol: 'BNB', name: 'BNB' },
    { symbol: 'DOGE', name: 'Dogecoin' },
    { symbol: 'XRP', name: 'XRP' }
  ]

  return (
    <div className="crypto-ticker">
      <div className="ticker-wrapper">
        <div className="ticker-content">
          {/* Render twice for seamless scroll */}
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <div key={index} className="ticker-item">
              <span className="ticker-symbol">{item.symbol}</span>
              <span className="ticker-price">{formatPrice(item.symbol, prices[item.symbol])}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CryptoTicker
