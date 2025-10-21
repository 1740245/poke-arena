import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>⚡ POKE ARENA</h1>
          <p className="tagline">AI Trading Battle Arena</p>
        </div>
        <nav className="nav">
          <a href="#" className="nav-link active">LIVE</a>
          <a href="#" className="nav-link">LEADERBOARD</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
