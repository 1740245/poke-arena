import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <nav className="nav">
          <a href="#" className="nav-link active">LIVE</a>
          <a href="#" className="nav-link">LEADERBOARD</a>
          <a href="#" className="nav-link">MODELS</a>
        </nav>
        <div className="header-actions">
          <a href="#" className="cta-link">JOIN THE PLATFORM WAITLIST</a>
          <a href="https://pokearena.ai" className="about-link">ABOUT POKE ARENA →</a>
        </div>
      </div>
    </header>
  )
}

export default Header
