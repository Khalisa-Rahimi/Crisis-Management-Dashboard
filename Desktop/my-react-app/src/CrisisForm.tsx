import React, { useState } from 'react';
import { useCrisis } from './CrisisContext';
import type { CrisisType, Urgency } from './types';

export default function CrisisForm() {
  const { addRequest } = useCrisis();
  const [title, setTitle] = useState("");
  const [type, setType] = useState<CrisisType>("Water");
  const [urgency, setUrgency] = useState<Urgency>("Medium");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !contact) return alert("لطفاً عنوان، موقعیت و شماره تماس را وارد کنید.");

    addRequest({ title, type, urgency, location, contact, description });
    setTitle(""); setLocation(""); setContact(""); setDescription("");
  };

  return (
    <div className="card">
      <h3>🚨 ثبت درخواست کمک جدید</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input className="input-field" placeholder="عنوان (مثلاً: نیاز به آب)" value={title} onChange={(e) => setTitle(e.target.value)} />
        
        <div style={{ display: "flex", gap: "10px" }}>
          <select className="input-field" value={type} onChange={(e) => setType(e.target.value as CrisisType)}>
            <option value="Water">💧 آب</option>
            <option value="Food">🍞 غذا</option>
            <option value="Medical">💊 دارو</option>
            <option value="Shelter">⛺ سرپناه</option>
          </select>

          <select className="input-field" value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)}>
            <option value="Low">عادی</option>
            <option value="Medium">متوسط</option>
            <option value="Critical">🚨 فوری</option>
          </select>
        </div>

        <input className="input-field" placeholder="موقعیت مکانی" value={location} onChange={(e) => setLocation(e.target.value)} />
        <input className="input-field" placeholder="شماره تماس" value={contact} onChange={(e) => setContact(e.target.value)} />
        <textarea className="input-field" placeholder="توضیحات..." value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />

        <button type="submit" className="btn-primary">ثبت درخواست</button>
      </form>
    </div>
  );
}