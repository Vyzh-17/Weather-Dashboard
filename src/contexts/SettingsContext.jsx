import React, { createContext, useState, useContext, useEffect } from 'react';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [refreshRate, setRefreshRate] = useState(3000); // Default to 3 seconds
  const [isLive, setIsLive] = useState(false); // Default to false (paused)

  // Handle theme changes by applying a class to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <SettingsContext.Provider value={{ theme, toggleTheme, refreshRate, setRefreshRate, isLive, setIsLive }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
