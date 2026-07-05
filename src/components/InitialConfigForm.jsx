import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { countries, boardTypes, citizenships } from '../data';

export default function InitialConfigForm() {
  const {
    citizenship, setCitizenship,
    startDate,   setStartDate,
    numDays,     setNumDays,
    destination, setDestination,
    boardType,   setBoardType,
  } = useBooking();

  const [error, setError] = useState('');

  const handleDaysChange = (val) => {
    const n = Math.max(1, Math.min(30, parseInt(val) || 1));
    setNumDays(n);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100"
        style={{ background: 'linear-gradient(to right, #f5f3ff, #faf5ff)' }}>
        <span className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
          1
        </span>
        <div>
          <h2 className="text-sm font-bold text-slate-800"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Step 1 — Trip Configuration
          </h2>
          <p className="text-xs text-slate-400">Seyahət detallarınızı doldurun</p>
        </div>
      </div>

      <div className="p-6">

        {error && (
          <div className="mb-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="flex flex-col gap-1.5">
            <label htmlFor="citizenship" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Citizenship
            </label>
            <select
              id="citizenship"
              value={citizenship}
              onChange={e => { setCitizenship(e.target.value); setError(''); }}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            >
              <option value="">Select citizenship…</option>
              {citizenships.map(c => (
                <option key={c.code} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="destination" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Destination Country
            </label>
            <select
              id="destination"
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            >
              {countries.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="startDate" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="numDays" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Duration (Days)
            </label>
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => handleDaysChange(numDays - 1)}
                disabled={numDays <= 1}
                className="w-11 h-11 flex items-center justify-center text-xl font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >−</button>
              <input
                type="number"
                id="numDays"
                value={numDays}
                onChange={e => handleDaysChange(e.target.value)}
                min="1" max="30"
                className="flex-1 h-11 text-center text-sm font-bold text-slate-800 bg-transparent border-none focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleDaysChange(numDays + 1)}
                disabled={numDays >= 30}
                className="w-11 h-11 flex items-center justify-center text-xl font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >+</button>
            </div>
            <p className="text-xs text-slate-400">1–30 days</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Board Type</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {boardTypes.map(bt => {
              const isActive = boardType === bt.code;
              return (
                <button
                  key={bt.code}
                  type="button"
                  onClick={() => setBoardType(bt.code)}
                  className={
                    isActive
                      ? 'text-left p-4 rounded-xl border-2 border-violet-500 bg-violet-50 transition-all duration-200'
                      : 'text-left p-4 rounded-xl border-2 border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50 transition-all duration-200'
                  }
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-slate-800"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {bt.name}
                    </span>
                    <span className={
                      isActive
                        ? 'text-xs font-extrabold px-2 py-0.5 rounded bg-violet-600 text-white'
                        : 'text-xs font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-500'
                    }>
                      {bt.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{bt.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
