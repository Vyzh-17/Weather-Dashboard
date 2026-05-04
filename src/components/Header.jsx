import React from 'react';
import { useSettings } from '../contexts/SettingsContext';

const Header = () => {
  const { theme, toggleTheme, refreshRate, setRefreshRate, isLive, setIsLive } = useSettings();

  const toggleLive = () => setIsLive(!isLive);

  const handleRateChange = (e) => {
    setRefreshRate(Number(e.target.value));
  };

  return (
    <header className="header">
      <div className="header-title">AtmosDash - Local Weather</div>
      <div className="settings-panel">
        <label className="refresh-control">
          Update Rate:
          <select value={refreshRate} onChange={handleRateChange}>
            <option value={1000}>1 Second</option>
            <option value={3000}>3 Seconds</option>
            <option value={5000}>5 Seconds</option>
          </select>
        </label>
        <button onClick={toggleLive} className="theme-toggle" style={{ borderColor: isLive ? 'var(--accent-color)' : 'var(--border-color)' }}>
          <span className={`live-badge ${isLive ? 'live-badge-active' : 'live-badge-paused'}`}></span>
          {isLive ? 'Live: On' : 'Live: Paused'}
        </button>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>
    </header>
  );
};

export default Header;
