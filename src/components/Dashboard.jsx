import React from 'react';
import StatCard from './StatCard';
import { useRealTimeData } from '../hooks/useRealTimeData';

const Dashboard = () => {
  const { data, history } = useRealTimeData();

  return (
    <div className="main-content">
      <div className="dashboard-grid">
        <StatCard title="Temperature" value={data.temperature} suffix="°C" />
        <StatCard title="Humidity" value={data.humidity} suffix="%" />
        <StatCard title="Wind Speed" value={data.windSpeed} suffix=" km/h" />
        <StatCard title="Air Quality Index" value={data.aqi} />
      </div>
      
      <div className="charts-section">
        <div className="chart-card">
          <div className="stat-header">Temperature History (°C)</div>
          <div className="chart-bars">
            {history.map((h, i) => {
              const minTemp = 15;
              const maxTemp = 35;
              const heightPercent = Math.max(10, Math.min(100, ((h.temperature - minTemp) / (maxTemp - minTemp)) * 100));

              return (
                <div 
                  key={i} 
                  className="chart-bar" 
                  style={{ 
                    height: `${heightPercent}%`,
                    opacity: i === history.length - 1 ? 1 : 0.6 + (0.4 * (i / history.length)),
                    filter: i === history.length - 1 ? 'drop-shadow(0 -4px 12px var(--accent-glow))' : 'none',
                    background: h.temperature > 28 ? 'linear-gradient(180deg, var(--danger-color) 0%, transparent 100%)' : h.temperature < 22 ? 'linear-gradient(180deg, var(--accent-color) 0%, transparent 100%)' : 'linear-gradient(180deg, var(--warning-color) 0%, transparent 100%)'
                  }}
                  title={`Temp: ${h.temperature}°C`}
                />
              );
            })}
          </div>
        </div>
        
        <div className="chart-card">
          <div className="stat-header">Real-time Weather Alerts</div>
          <div className="activity-list">
            {history.slice(-3).reverse().map((h, i) => (
              <div key={i} className="activity-item">
                <div className="activity-item-title">Update Received</div>
                <div className="activity-item-meta">
                  <span>Temp: {h.temperature}°C</span>
                  <span>Wind: {h.windSpeed} km/h</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
