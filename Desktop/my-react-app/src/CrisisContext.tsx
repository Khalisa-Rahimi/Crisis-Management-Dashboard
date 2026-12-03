import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { CrisisRequest } from './types';

// تابع پخش صدای بوق برای درخواست‌های فوری
function playAlertSound() {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
    oscillator.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.8);
  } catch (e) {
    console.log("Audio not supported");
  }
}

type Theme = "light" | "dark";

interface CrisisContextType {
  requests: CrisisRequest[];
  addRequest: (req: Omit<CrisisRequest, 'id' | 'status' | 'createdAt'>) => void;
  resolveRequest: (id: number) => void;
  deleteRequest: (id: number) => void;
  theme: Theme;
  toggleTheme: () => void;
}

const CrisisContext = createContext<CrisisContextType | undefined>(undefined);

export const CrisisProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // مدیریت تم (روشن/تاریک)
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem("app_theme") as Theme) || "light";
  });

  useEffect(() => {
    localStorage.setItem("app_theme", theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  // مدیریت داده‌های بحران
  const [requests, setRequests] = useState<CrisisRequest[]>(() => {
    const saved = localStorage.getItem("afghanistan_crisis_data");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("afghanistan_crisis_data", JSON.stringify(requests));
  }, [requests]);

  const addRequest = (req: Omit<CrisisRequest, 'id' | 'status' | 'createdAt'>) => {
    const newRequest: CrisisRequest = { 
      ...req, 
      id: Date.now(), 
      status: "Pending",
      createdAt: Date.now()
    };
    setRequests((prev) => [newRequest, ...prev]);

    // اگر درخواست فوری بود، صدا پخش شود
    if (req.urgency === "Critical") {
      playAlertSound();
    }
  };

  const resolveRequest = (id: number) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Resolved" } : r)));
  };

  const deleteRequest = (id: number) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <CrisisContext.Provider value={{ requests, addRequest, resolveRequest, deleteRequest, theme, toggleTheme }}>
      {children}
    </CrisisContext.Provider>
  );
};

export const useCrisis = () => {
  const context = useContext(CrisisContext);
  if (!context) throw new Error("useCrisis must be used within CrisisProvider");
  return context;
};