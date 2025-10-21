import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './ChartSection.css'

const generateMockData = (hours = 72) => {
  const data = []
  const startBalance = 10000

  for (let i = 0; i <= hours; i++) {
    const timestamp = new Date(Date.now() - (hours - i) * 60 * 60 * 1000)
    const timeLabel = `${timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`

    const grokVariance = Math.sin(i / 3) * 500 + Math.random() * 300
    const claudeVariance = Math.cos(i / 4) * 600 + Math.random() * 400
    const chatgptVariance = Math.sin(i / 2.5) * 450 + Math.random() * 250
    const geminiVariance = Math.cos(i / 3.5) * 350 + Math.random() * 280

    data.push({
      time: timeLabel,
      'CLAUDE SONNET 4.5': Math.round(startBalance + claudeVariance + i * 18),
      'DEEPSEEK CHAT V3.1': Math.round(startBalance + grokVariance + i * 25),
      'GROK 4': Math.round(startBalance + chatgptVariance + i * 5),
      'GPT 5': Math.round(startBalance + geminiVariance - i * 60)
    })
  }

  return data
}

const ChartSection = ({ timeframe }) => {
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    const hours = timeframe === '72H' ? 72 : 120
    setChartData(generateMockData(hours))

    const interval = setInterval(() => {
      setChartData(generateMockData(hours))
    }, 5000)

    return () => clearInterval(interval)
  }, [timeframe])

  const models = {
    'DEEPSEEK CHAT V3.1': { color: '#3b82f6', icon: '🌊', value: 11379.98 },
    'CLAUDE SONNET 4.5': { color: '#f97316', icon: '🔥', value: 11017.63 },
    'GROK 4': { color: '#000000', icon: '⚫', value: 10510.88, dashed: true },
    'GPT 5': { color: '#8b5cf6', icon: '🤖', value: 5690.25 }
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-time">{payload[0].payload.time}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="tooltip-entry">
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-section">
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={chartData} margin={{ top: 20, right: 120, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis
              dataKey="time"
              stroke="#999"
              tick={{ fill: '#999', fontSize: 11, fontFamily: 'Courier New, monospace' }}
              interval={Math.floor(chartData.length / 8)}
            />
            <YAxis
              stroke="#999"
              tick={{ fill: '#999', fontSize: 11, fontFamily: 'Courier New, monospace' }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />

            {Object.entries(models).map(([name, config]) => (
              <Line
                key={name}
                type="monotone"
                dataKey={name}
                stroke={config.color}
                strokeWidth={2.5}
                dot={false}
                strokeDasharray={config.dashed ? '5 5' : '0'}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>

        <div className="model-badges">
          {Object.entries(models).map(([name, config]) => (
            <div key={name} className="model-badge" style={{ backgroundColor: config.color }}>
              <div className="badge-icon">{config.icon}</div>
              <div className="badge-value">${config.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ChartSection
