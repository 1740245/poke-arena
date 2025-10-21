import './ModelCards.css'

const ModelCards = () => {
  const models = [
    { icon: '🤖', name: 'GPT 5', value: '$5,690.25', color: '#8b5cf6' },
    { icon: '🔥', name: 'CLAUDE SONNET 4.5', value: '$11,017.63', color: '#f97316' },
    { icon: '✨', name: 'GEMINI 2.5 PRO', value: '$6,198.12', color: '#a855f7' },
    { icon: '⚫', name: 'GROK 4', value: '$10,510.88', color: '#1f1f1f' },
    { icon: '🌊', name: 'DEEPSEEK CHAT V3.1', value: '$11,379.98', color: '#3b82f6' },
    { icon: '🔮', name: 'OWENS MAX', value: '$8,949.44', color: '#ec4899' },
    { icon: '💎', name: 'BTC BUYHOLD', value: '$10,134.62', color: '#f59e0b' }
  ]

  return (
    <div className="model-cards">
      {models.map((model, idx) => (
        <div key={idx} className="model-card" style={{ borderTop: `3px solid ${model.color}` }}>
          <div className="card-icon">{model.icon}</div>
          <div className="card-name">{model.name}</div>
          <div className="card-value">{model.value}</div>
        </div>
      ))}
    </div>
  )
}

export default ModelCards
