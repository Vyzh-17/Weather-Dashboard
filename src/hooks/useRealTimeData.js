import { useState, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';

let lastTemp = 24.5;
let lastHum = 60;
let lastWind = 15;
let lastAqi = 45;

const generateData = () => {
  lastTemp = lastTemp + (Math.random() * 1.5 - 0.7);
  lastHum = Math.min(100, Math.max(0, lastHum + (Math.random() * 4 - 2)));
  lastWind = Math.max(0, lastWind + (Math.random() * 6 - 3));
  lastAqi = Math.max(0, lastAqi + (Math.random() * 4 - 2));
  
  return {
    temperature: parseFloat(lastTemp.toFixed(1)),
    humidity: Math.floor(lastHum),
    windSpeed: Math.floor(lastWind),
    aqi: Math.floor(lastAqi)
  };
};

export const useRealTimeData = () => {
  const { refreshRate, isLive } = useSettings();
  const [data, setData] = useState(generateData());
  const [history, setHistory] = useState([generateData()]);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newData = generateData();
      setData(newData);
      setHistory(prev => {
        const newHistory = [...prev, newData];
        if (newHistory.length > 20) newHistory.shift();
        return newHistory;
      });
    }, refreshRate);

    return () => clearInterval(interval);
  }, [refreshRate, isLive]);

  return { data, history };
};
