import React, { useState } from 'react';
import { CrisisProvider, useCrisis } from './CrisisContext';
import CrisisForm from './CrisisForm';
import './App.css';

// تابع تبدیل زمان به متن (مثلاً: 5 دقیقه پیش)
function timeAgo(timestamp: number) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "همین الان";
  if (minutes < 60) return `${minutes} دقیقه پیش`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ساعت پیش`;
  return `${Math.floor(hours / 24)} روز پیش`;
}

function Dashboard() {
  const { requests, resolveRequest, deleteRequest, theme, toggleTheme } = useCrisis();
  
  // استیت‌های جستجو و فیلتر
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  // محاسبه آمار زنده
  const total = requests.length;
  const critical = requests.filter(r => r.urgency === "Critical" && r.status === "Pending").length;
  const resolved = requests.filter(r => r.status === "Resolved").length;

  // فیلتر کردن داده‌ها
  const filteredRequests = requests.filter(req => {
    const matchSearch = req.title.includes(searchTerm) || req.location.includes(searchTerm);
    const matchType = filterType === "All" || req.type === filterType;
    const matchStatus = filterStatus === "All" || req.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1> مرکز امداد و مدیریت بحران</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? " حالت تاریک" : " حالت روشن"}
        </button>
      </header>

      {/* آمار زنده */}
      <div className="stats-container">
        <div className="stat-box">کل درخواست‌ها: {total}</div>
        <div className="stat-box critical">🚨 فوری: {critical}</div>
        <div className="stat-box success">✅ حل شده: {resolved}</div>
      </div>

      <div className="main-content">
        <CrisisForm />

        <div className="list-section">
          {/* جستجو و فیلتر */}
          <div className="filters">
            <input 
              className="input-field" 
              placeholder="جستجو در عنوان یا مکان..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <select className="input-field" onChange={e => setFilterType(e.target.value)}>
                <option value="All">همه انواع</option>
                <option value="Water">💧 آب</option>
                <option value="Food">🍞 غذا</option>
                <option value="Medical">💊 دارو</option>
                <option value="Shelter">⛺ سرپناه</option>
              </select>
              <select className="input-field" onChange={e => setFilterStatus(e.target.value)}>
                <option value="All">همه وضعیت‌ها</option>
                <option value="Pending">در انتظار</option>
                <option value="Resolved">حل شده</option>
              </select>
            </div>
          </div>

          {/* لیست درخواست‌ها */}
          {filteredRequests.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--text-sub)" }}>درخواستی یافت نشد.</p>
          ) : (
            filteredRequests.map(req => (
              <div key={req.id} className="request-card" style={{ borderLeftColor: req.urgency === 'Critical' ? '#ef4444' : req.urgency === 'Medium' ? '#f59e0b' : '#22c55e' }}>
                <div className="req-info">
                  <h3>{req.title} ({req.type})</h3>
                  <p>📍 {req.location} | ⏱️ {timeAgo(req.createdAt)}</p>
                  <p>📞 {req.contact}</p>
                </div>
                
                <div className="req-actions">
                  <span className={`status-badge ${req.status === "Resolved" ? "resolved" : "pending"}`}>
                    {req.status === "Pending" ? "در انتظار" : "حل شده"}
                  </span>
                  
                  {/* دکمه کپی شماره تماس */}
                  <button 
                    className="btn-copy" 
                    onClick={() => {
                      navigator.clipboard.writeText(req.contact);
                      alert("شماره تماس کپی شد!");
                    }}
                  >
                    📞 کپی
                  </button>

                  {req.status === "Pending" && (
                    <button className="btn-resolve" onClick={() => resolveRequest(req.id)}>✔️ حل شد</button>
                  )}
                  <button className="btn-delete" onClick={() => deleteRequest(req.id)}>🗑️</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CrisisProvider>
      <Dashboard />
    </CrisisProvider>
  );
}