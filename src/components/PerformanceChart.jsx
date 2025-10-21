import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './PerformanceChart.css'

// Generate mock historical data for the 4 AI models
const generateMockData = () => {
  const data = []
  const startBalance = 10000
  const hours = 24 // Last 24 hours of trading

  for (let i = 0; i <= hours; i++) {
    const timestamp = new Date(Date.now() - (hours - i) * 60 * 60 * 1000)
    const timeLabel = timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

    // Simulate different trading strategies with varying volatility
    const grokVariance = Math.sin(i / 3) * 500 + Math.random() * 300
    const claudeVariance = Math.cos(i / 4) * 400 + Math.random() * 200
    const chatgptVariance = Math.sin(i / 2.5) * 450 + Math.random() * 250
    const geminiVariance = Math.cos(i / 3.5) * 350 + Math.random() * 280

    data.push({
      time: timeLabel,
      Grok: Math.round(startBalance + grokVariance + i * 20),
      Claude: Math.round(startBalance + claudeVariance + i * 35),
      ChatGPT: Math.round(startBalance + chatgptVariance + i * 25),
      Gemini: Math.round(startBalance + geminiVariance + i * 15)
    })
  }

  return data
}

const PerformanceChart = () => {
  const [chartData, setChartData] = useState([])
  const [selectedModels, setSelectedModels] = useState({
    Grok: true,
    Claude: true,
    ChatGPT: true,
    Gemini: true
  })
  const [timeRange, setTimeRange] = useState('ALL') // 'ALL' or '72H'
  const [displayMode, setDisplayMode] = useState('$') // '$' or '%'

  useEffect(() => {
    // Initial data load
    setChartData(generateMockData())

    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      setChartData(generateMockData())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const toggleModel = (model) => {
    setSelectedModels(prev => ({
      ...prev,
      [model]: !prev[model]
    }))
  }

  const modelColors = {
    Grok: '#00d4ff',
    Claude: '#7b2cbf',
    ChatGPT: '#10b981',
    Gemini: '#f59e0b'
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="time">{payload[0].payload.time}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h2 className="chart-title">TOTAL ACCOUNT VALUE</h2>
        <div className="chart-controls-wrapper">
          <div className="chart-controls">
            <button
              className={`control-btn ${timeRange === 'ALL' ? 'active' : ''}`}
              onClick={() => setTimeRange('ALL')}
            >
              ALL
            </button>
            <button
              className={`control-btn ${timeRange === '72H' ? 'active' : ''}`}
              onClick={() => setTimeRange('72H')}
            >
              72H
            </button>
          </div>
          <div className="chart-controls">
            <button
              className={`control-btn ${displayMode === '$' ? 'active' : ''}`}
              onClick={() => setDisplayMode('$')}
            >
              $
            </button>
            <button
              className={`control-btn ${displayMode === '%' ? 'active' : ''}`}
              onClick={() => setDisplayMode('%')}
            >
              %
            </button>
          </div>
        </div>
      </div>

      <div className="model-toggles">
        {Object.keys(modelColors).map(model => (
          <button
            key={model}
            className={`model-toggle ${selectedModels[model] ? 'active' : ''}`}
            style={{
              borderColor: selectedModels[model] ? modelColors[model] : '#333',
              color: selectedModels[model] ? modelColors[model] : '#666'
            }}
            onClick={() => toggleModel(model)}
          >
            {model}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={500}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis
            dataKey="time"
            stroke="#888"
            tick={{ fill: '#888' }}
            interval={2}
          />
          <YAxis
            stroke="#888"
            tick={{ fill: '#888' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />

          {selectedModels.Grok && (
            <Line
              type="monotone"
              dataKey="Grok"
              stroke={modelColors.Grok}
              strokeWidth={2}
              dot={false}
            />
          )}
          {selectedModels.Claude && (
            <Line
              type="monotone"
              dataKey="Claude"
              stroke={modelColors.Claude}
              strokeWidth={2}
              dot={false}
            />
          )}
          {selectedModels.ChatGPT && (
            <Line
              type="monotone"
              dataKey="ChatGPT"
              stroke={modelColors.ChatGPT}
              strokeWidth={2}
              dot={false}
            />
          )}
          {selectedModels.Gemini && (
            <Line
              type="monotone"
              dataKey="Gemini"
              stroke={modelColors.Gemini}
              strokeWidth={2}
              dot={false}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PerformanceChart
