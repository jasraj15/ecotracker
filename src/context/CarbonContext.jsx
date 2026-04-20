import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { fetchGroceriesMock, delay } from '../services/mockApi';
import { useAuth } from './AuthContext';

const CarbonContext = createContext();

// Simple mock DB lookup
const emissionFactors = {
  'Beef': 27.0,
  'Cheese': 21.0,
  'Chicken': 6.9,
  'Pork': 12.1,
  'Milk': 3.2,
  'Eggs': 4.8,
  'Rice': 4.0,
  'Tomatoes': 1.4,
  'Lentils': 0.9,
  'Tofu': 2.0
};

export const CarbonProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      fetchGroceriesMock().then(data => {
        setItems(data);
        setLoading(false);
      });
    } else {
      setItems([]);
    }
  }, [user]);

  const addItems = async (newItemsText) => {
    // Simulate API logic to parse text
    setLoading(true);
    await delay(1000);
    
    // Very rudimentary parser: split by line, look for known names
    const lines = newItemsText.split(/\r?\n/);
    const parsed = lines.map(line => {
      if (!line.trim()) return null;
      
      const parsedItem = Object.keys(emissionFactors).find(k => line.toLowerCase().includes(k.toLowerCase()));
      
      if (parsedItem) {
        return {
          id: Date.now() + Math.random(),
          name: parsedItem,
          category: 'Grocery', // Simplification
          amount: '1 unit',
          co2: emissionFactors[parsedItem],
          date: new Date().toISOString()
        };
      }
      
      // Fallback for unknown items like "Banana"
      return {
        id: Date.now() + Math.random(),
        name: line.trim(), // Use the user's string directly
        category: 'Other Produce',
        amount: '1 unit',
        co2: 0.8, // Generic low carbon default for unmapped data
        date: new Date().toISOString()
      };
    }).filter(v => v);

    setItems([...parsed, ...items]);
    setLoading(false);
  };

  return (
    <CarbonContext.Provider value={{ items, loading, addItems, emissionFactors }}>
      {children}
    </CarbonContext.Provider>
  );
};

export const useCarbon = () => useContext(CarbonContext);
