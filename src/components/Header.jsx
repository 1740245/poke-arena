import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">⚡</div>
          <div className="logo-text">
            <span className="arena-text">Alpha Arena</span>
            <span className="by-text">by No#1</span>
          </div>
        </div>
        <nav className="nav">
          <a href="#" className="nav-link active">LIVE</a>
          <a href="#" className="nav-link">LEADERBOARD</a>
          <a href="#" className="nav-link">MODELS</a>
        </nav>
        <div className="header-actions">
          <a href="#" className="action-link">JOIN THE PLATFORM WAITLIST</a>
          <a href="#" className="action-link">ABOUT NOF1</a>
        </div>
      </div>
    </header>
  )
}

export default Header
