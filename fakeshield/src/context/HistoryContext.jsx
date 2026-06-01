import React, { createContext, useContext, useState } from 'react';

const HistoryContext = createContext();

export const HistoryProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fakeshield-history') || '[]');
    } catch {
      return [];
    }
  });

  const addEntry = (entry) => {
    const newEntry = { ...entry, id: Date.now(), timestamp: new Date().toISOString() };
    const updated = [newEntry, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem('fakeshield-history', JSON.stringify(updated));
    return newEntry;
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('fakeshield-history');
  };

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => useContext(HistoryContext);
