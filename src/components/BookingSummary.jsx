import React, { useMemo, useState } from 'react';
import { useBooking } from '../context/BookingContext';

export default function BookingSummary() {
  const {
    citizenship, startDate, numDays, destination, boardType,
    breakdown, grandTotal,
  } = useBooking();

  const [confirmed, setConfirmed] = useState(false);

  const bookingRef = useMemo(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return 'HTL-' + Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }, []);

  const boardLabel = { FB: 'Full Board', HB: 'Half Board', NB: 'No Board' };

  const boardBadgeClass = boardType === 'FB'
    ? 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700'
    : boardType === 'HB'
    ? 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700'
    : 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500';

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100"
        style={{ background: 'linear-gradient(to right, #f5f3ff, #faf5ff)' }}>
        <span className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
          3
        </span>
        <div>
          <h2 className="text-sm font-bold text-slate-800"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Step 3 — Summary &amp; Price Calculation
          </h2>
          <p className="text-xs text-slate-400">Seçimlərinizin icmalı və ümumi qiymət</p>
        </div>
      </div>

      <div className="p-6 space-y-8">

        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Configuration Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Citizenship', value: citizenship || '—' },
              { label: 'Destination', value: destination },
              { label: 'Start Date',  value: startDate  || '—' },
              { label: 'Duration',    value: numDays ? `${numDays} day${numDays > 1 ? 's' : ''}` : '—' },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3">
                <p className="text-xs text-slate-400 font-medium mb-0.5">{item.label}</p>
                <p className="text-sm font-bold text-slate-800">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-slate-400">Board Type:</span>
            <span className={boardBadgeClass}>{boardType} — {boardLabel[boardType]}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Daily Selections</h3>
          <div className="flex flex-col gap-2">
            {breakdown.map(day => (
              <div key={day.dayIndex} className="flex items-start gap-4 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3">
                <div className="w-20 shrink-0">
                  <p className="text-xs font-bold text-violet-600">Day {day.dayIndex + 1}</p>
                  <p className="text-[11px] text-slate-400 leading-tight mt-0.5">{day.date}</p>
                </div>
                <div className="flex-1 flex flex-wrap items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                    {day.hotelName}
                  </span>
                  {day.lunchName && (
                    <span className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5 rounded-full">
                      🍽 {day.lunchName}
                    </span>
                  )}
                  {day.dinnerName && (
                    <span className="text-xs bg-orange-50 text-orange-700 border border-orange-100 px-2 py-0.5 rounded-full">
                      🌙 {day.dinnerName}
                    </span>
                  )}
                  {!day.lunchName && !day.dinnerName && boardType !== 'NB' && (
                    <span className="text-xs text-slate-400 italic">Yemək seçilməyib</span>
                  )}
                  {boardType === 'NB' && (
                    <span className="text-xs text-slate-400 italic">Yemək daxil deyil</span>
                  )}
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-bold text-slate-800">${day.dayTotal}</p>
                  <p className="text-[11px] text-slate-400">
                    H:${day.hotelPrice}
                    {day.lunchPrice > 0 && ` + L:$${day.lunchPrice}`}
                    {day.dinnerPrice > 0 && ` + D:$${day.dinnerPrice}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Total Price Calculation</h3>
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left text-xs font-semibold text-slate-400 px-4 py-2.5">Gün</th>
                  <th className="text-right text-xs font-semibold text-slate-400 px-4 py-2.5">Otel</th>
                  <th className="text-right text-xs font-semibold text-slate-400 px-4 py-2.5">Nahar</th>
                  <th className="text-right text-xs font-semibold text-slate-400 px-4 py-2.5">Şam</th>
                  <th className="text-right text-xs font-semibold text-slate-400 px-4 py-2.5">Cəmi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {breakdown.map(day => (
                  <tr key={day.dayIndex} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2.5 text-slate-700 font-medium">Day {day.dayIndex + 1}</td>
                    <td className="px-4 py-2.5 text-right text-slate-600">${day.hotelPrice}</td>
                    <td className="px-4 py-2.5 text-right text-slate-600">{day.lunchPrice  > 0 ? `$${day.lunchPrice}`  : '—'}</td>
                    <td className="px-4 py-2.5 text-right text-slate-600">{day.dinnerPrice > 0 ? `$${day.dinnerPrice}` : '—'}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-slate-800">${day.dayTotal}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-violet-200 bg-violet-50">
                  <td colSpan={4} className="px-4 py-3 text-sm font-bold text-violet-700">
                    Grand Total
                  </td>
                  <td className="px-4 py-3 text-right text-xl font-extrabold text-violet-700">${grandTotal}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setConfirmed(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-violet-200 hover:shadow-violet-300 transition-all duration-200 hover:-translate-y-0.5"
          >
            Rezervasiya Tamamla
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </button>
        </div>
      </div>

      {confirmed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="modal-enter bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>

            <h2 className="text-xl font-extrabold text-slate-800 mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Rezervasiya Təsdiqləndi!
            </h2>
            <p className="text-sm text-slate-400 mb-5">
              Ref: <span className="font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">{bookingRef}</span>
            </p>

            <div className="bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-left space-y-2.5 mb-6">
              {[
                { k: 'Citizenship', v: citizenship || '—' },
                { k: 'Destination', v: destination },
                { k: 'Board Type',  v: `${boardType} — ${boardLabel[boardType]}` },
                { k: 'Duration',    v: `${numDays} day${numDays > 1 ? 's' : ''}` },
                { k: 'Total',       v: `$${grandTotal}` },
              ].map(r => (
                <div key={r.k} className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">{r.k}</span>
                  <span className={r.k === 'Total' ? 'font-extrabold text-violet-600 text-base' : 'font-bold text-slate-800'}>
                    {r.v}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold rounded-xl transition-colors duration-200"
            >
              Yeni Rezervasiya
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
