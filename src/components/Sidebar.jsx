import React from 'react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
        </svg>
        AtmosDash
      </div>
      <nav className="sidebar-nav">
        <div className="nav-item active">Current Conditions</div>
        <div className="nav-item">Forecast Models</div>
        <div className="nav-item">Global Radar</div>
        <div className="nav-item">Station Settings</div>
      </nav>
    </aside>
  );
};

export default Sidebar;
