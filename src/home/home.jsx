import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscribe } from '../gameNotifier.js';

const QUOTES = [
  'Simplicity is the ultimate sophistication.',
  'Life finds a way.',
  'Small changes compound into big results.',
  'Stay curious.',
];

function ActivityItem({ text }) {
  return <li>{text}</li>;
}

export function Home() {
  const userName = localStorage.getItem('userName') || 'Guest';
  const [activities, setActivities] = useState([]);
  const [quote, setQuote] = useState('');

  useEffect(() => subscribe((msg) => {
  const text =
    msg.type === 'score' ? `${msg.from} finished with ${msg.value}%` :
    msg.type === 'action' ? `${msg.from} used ${msg.value.action}` :
    `${msg.from}: ${msg.value}`;
  setActivities(prev => [text, ...prev].slice(0, 5));
}), []);

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  return (
    <main>
      <a className="github-link" href="https://github.com/Casen-DG/startup" target="_blank" rel="noreferrer">
        View on GitHub
      </a>

      <div className="home-layout">
        {/* Left: user and menu */}
        <section className="panel">
          <p className="user-line">Welcome, <span id="player-name">{userName}</span></p>
          <Link to="/login" className="btn btn-success w-100 mb-3">Log In</Link>

          <nav className="menu">
            <Link to="/play" className="menu-item active">New Simulation</Link>
            <Link to="/log" className="menu-item">Specimen Log</Link>
            <Link to="/leaderboard" className="menu-item">Leaderboard</Link>
            <Link to="/settings" className="menu-item">Settings</Link>
          </nav>
        </section>

        {/* Right: simulation radar */}
        <section className="radar-wrap">
          <div className="radar">
            <div className="ring r1"></div>
            <div className="ring r2"></div>
            <div className="ring r3"></div>
            <span className="dot" style={{ top: '40%', left: '55%' }}></span>
            <span className="dot" style={{ top: '60%', left: '45%' }}></span>
            <span className="dot" style={{ top: '35%', left: '40%' }}></span>
          </div>
        </section>
      </div>

      {/* Bottom: quote and live activity */}
      <div className="info-row">
        <section className="panel">
          <h2>Quote of the day</h2>
          <p className="quote">"{quote}"</p>
        </section>

        <section className="panel">
          <h2>Live activity</h2>
          <ul className="activity">
            {activities.length === 0 ? (
              <li>Waiting for activity...</li>
            ) : (
              activities.map((text, i) => <ActivityItem key={i} text={text} />)
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}
