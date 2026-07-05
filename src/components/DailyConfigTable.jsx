import React from 'react';
import { useBooking } from '../context/BookingContext';
import { hotels, meals } from '../data';

export default function DailyConfigTable() {
  const { destination, boardType, dailySelections, updateDaySelection, breakdown } = useBooking();

  const destHotels  = hotels[destination]        || [];
  const lunchOpts   = meals[destination]?.lunch  || [];
  const dinnerOpts  = meals[destination]?.dinner || [];

  const selectBase =
    'w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 ' +
    'focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all ' +
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-slate-50';

  const boardBadgeClass = boardType === 'FB'
    ? 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700'
    : boardType === 'HB'
    ? 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700'
    : 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500';

  const boardLabel = { FB: 'Full Board', HB: 'Half Board', NB: 'No Board' };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100"
        style={{ background: 'linear-gradient(to right, #f5f3ff, #faf5ff)' }}>
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            2
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-800"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Step 2 — Daily Customization
            </h2>
            <p className="text-xs text-slate-400">Hər gün üçün otel və yemək seçin</p>
          </div>
        </div>
        <span className={boardBadgeClass}>{boardLabel[boardType]}</span>
      </div>

      {boardType === 'HB' && (
        <div className="mx-6 mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl px-4 py-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <span><strong>Half Board:</strong> Hər gün üçün yalnız Nahar <strong>YA DA</strong> Şam yeyilməsi seçilə bilər.</span>
        </div>
      )}
      {boardType === 'NB' && (
        <div className="mx-6 mt-4 flex items-start gap-2 bg-slate-100 border border-slate-200 text-slate-600 text-xs rounded-xl px-4 py-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <span><strong>No Board:</strong> Bu planda yemək daxil deyil.</span>
        </div>
      )}

      <div className="p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 pr-4">Gün / Tarix</th>
              <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">Otel</th>
              <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">Nahar (Lunch)</th>
              <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">Şam (Dinner)</th>
              <th className="text-right text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 pl-4">Günlük</th>
            </tr>
          </thead>
          <tbody>
            {dailySelections.map((day, idx) => {
              const cost = breakdown[idx] || { hotelPrice: 0, lunchPrice: 0, dinnerPrice: 0, dayTotal: 0 };
              return (
                <tr key={day.dayIndex} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">

                  <td className="py-3 pr-4 align-middle">
                    <span className="block font-bold text-slate-800">Gün {day.dayIndex + 1}</span>
                    <span className="block text-xs text-slate-400 mt-0.5">{day.date}</span>
                  </td>

                  <td className="py-3 px-2 align-middle">
                    <select
                      value={day.hotelId}
                      onChange={e => updateDaySelection(day.dayIndex, { hotelId: e.target.value })}
                      className={selectBase}
                    >
                      <option value="">— Otel seçin —</option>
                      {destHotels.map(h => (
                        <option key={h.id} value={h.id}>{h.name} (${h.price}/gecə)</option>
                      ))}
                    </select>
                  </td>

                  <td className="py-3 px-2 align-middle">
                    <select
                      value={day.lunchId || ''}
                      onChange={e => updateDaySelection(day.dayIndex, { lunchId: e.target.value ? Number(e.target.value) : null })}
                      disabled={boardType === 'NB'}
                      className={selectBase}
                    >
                      <option value="">Nahar yox</option>
                      {lunchOpts.map(l => (
                        <option key={l.id} value={l.id}>{l.name} (+${l.price})</option>
                      ))}
                    </select>
                  </td>

                  <td className="py-3 px-2 align-middle">
                    <select
                      value={day.dinnerId || ''}
                      onChange={e => updateDaySelection(day.dayIndex, { dinnerId: e.target.value ? Number(e.target.value) : null })}
                      disabled={boardType === 'NB'}
                      className={selectBase}
                    >
                      <option value="">Şam yox</option>
                      {dinnerOpts.map(d => (
                        <option key={d.id} value={d.id}>{d.name} (+${d.price})</option>
                      ))}
                    </select>
                  </td>

                  <td className="py-3 pl-4 align-middle text-right">
                    <span className="block font-bold text-slate-800">${cost.dayTotal}</span>
                    <span className="block text-xs text-slate-400 mt-0.5">
                      H:${cost.hotelPrice}
                      {cost.lunchPrice > 0 && ` + L:$${cost.lunchPrice}`}
                      {cost.dinnerPrice > 0 && ` + D:$${cost.dinnerPrice}`}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
