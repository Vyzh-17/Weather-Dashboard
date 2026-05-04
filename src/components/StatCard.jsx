import React, { useEffect, useState } from 'react';

const StatCard = ({ title, value, prefix = "", suffix = "" }) => {
  const [prevValue, setPrevValue] = useState(value);
  const [trend, setTrend] = useState(0); // 0 no change, 1 up, -1 down

  useEffect(() => {
    if (value > prevValue) setTrend(1);
    else if (value < prevValue) setTrend(-1);
    else setTrend(0);
    
    setPrevValue(value);
    
    // reset trend highlight after animation duration
    const timeout = setTimeout(() => setTrend(0), 1000);
    return () => clearTimeout(timeout);
  }, [value, prevValue]);

  return (
    <div className={`stat-card ${trend === 1 ? 'trend-up' : trend === -1 ? 'trend-down' : ''}`}>
      <div className="stat-header">{title}</div>
      <div className="stat-value">
        {prefix}{value.toLocaleString()}{suffix}
      </div>
      {trend !== 0 && (
        <div className={`stat-change ${trend === 1 ? 'positive' : trend === -1 ? 'negative' : ''}`}>
          {trend === 1 ? '↑ Rising' : '↓ Falling'}
        </div>
      )}
    </div>
  );
};

export default StatCard;
