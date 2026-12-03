import { useState, useEffect } from 'react';

// 1. Use a generic <T> so the hook works with any data type
export function useLocalStorage<T>(key: string, initialValue: T) {
  
  // 2. Initialize state by checking localStorage first (Lazy Initialization)
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        // If data exists, parse it from JSON string
        return JSON.parse(saved);
      }
      // If no data exists, return the initial value provided
      return initialValue;
    } catch (error) {
      console.error("Error reading localStorage:", error);
      return initialValue;
    }
  });

  // 3. Save to localStorage whenever the value changes
  useEffect(() => {
    try {
      // Convert the value to a JSON string and save it
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  }, [key, value]); // This effect runs every time the key or value changes

  // 4. Return the value and setter function, just like useState does
  return [value, setValue] as const;
}