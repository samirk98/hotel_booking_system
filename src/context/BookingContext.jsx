import React, { createContext, useContext, useState, useEffect } from 'react';
import { hotels, meals } from '../data';

const BookingContext = createContext();

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider');
  return ctx;
};

export const BookingProvider = ({ children }) => {
  const [citizenship, setCitizenship] = useState('');
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [numDays, setNumDays] = useState(3);
  const [destination, setDestination] = useState('Turkey');
  const [boardType, setBoardType] = useState('FB');
  const [dailySelections, setDailySelections] = useState([]);

  const getDateLabel = (start, offset) => {
    if (!start) return `Day ${offset + 1}`;
    const d = new Date(start);
    d.setDate(d.getDate() + offset);
    return d.toLocaleDateString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  useEffect(() => {
    setDailySelections(prev => {
      const result = [];
      for (let i = 0; i < numDays; i++) {
        const existing = prev[i];
        if (existing && existing.destination === destination) {
          let { lunchId, dinnerId } = existing;
          if (boardType === 'NB') { lunchId = null; dinnerId = null; }
          else if (boardType === 'HB' && lunchId && dinnerId) { dinnerId = null; }
          result.push({ ...existing, date: getDateLabel(startDate, i), lunchId, dinnerId });
        } else {
          
          result.push({
            dayIndex: i,
            date: getDateLabel(startDate, i),
            destination,
            hotelId: '',      
            lunchId: null,
            dinnerId: null,
          });
        }
      }
      return result;
    });
  }, [numDays, destination, startDate, boardType]);

  const updateDaySelection = (dayIndex, fields) => {
    setDailySelections(prev =>
      prev.map(day => {
        if (day.dayIndex !== dayIndex) return day;
        let updated = { ...day, ...fields };
        if (boardType === 'NB') {
          updated.lunchId = null; updated.dinnerId = null;
        } else if (boardType === 'HB') {
          if (fields.lunchId != null && fields.lunchId !== '') updated.dinnerId = null;
          else if (fields.dinnerId != null && fields.dinnerId !== '') updated.lunchId = null;
        }
        return updated;
      })
    );
  };

  const validateStep1 = () => {
    if (!citizenship) return 'Zəhmət olmasa vətəndaşlığınızı seçin.';
    if (!startDate)   return 'Zəhmət olmasa başlanğıc tarixi seçin.';
    if (!numDays || numDays < 1) return 'Gün sayı ən az 1 olmalıdır.';
    if (numDays > 30) return 'Maksimum 30 gün seçmək olar.';
    return null;
  };

  /** Real-time pricing */
  const getBookingDetails = () => {
    let grandTotal = 0;
    const breakdown = dailySelections.map(day => {
      const destHotels = hotels[destination] || [];
      const hotel = destHotels.find(h => h.id === Number(day.hotelId));
      const destMeals = meals[destination] || { lunch: [], dinner: [] };
      const lunch  = day.lunchId  ? destMeals.lunch.find(l => l.id === Number(day.lunchId))   : null;
      const dinner = day.dinnerId ? destMeals.dinner.find(d => d.id === Number(day.dinnerId)) : null;
      const hotelPrice  = hotel  ? hotel.price  : 0;
      const lunchPrice  = lunch  ? lunch.price  : 0;
      const dinnerPrice = dinner ? dinner.price : 0;
      const dayTotal = hotelPrice + lunchPrice + dinnerPrice;
      grandTotal += dayTotal;
      return {
        dayIndex: day.dayIndex, date: day.date,
        hotelName: hotel ? hotel.name : '—',
        hotelPrice, lunchName: lunch?.name ?? null, lunchPrice,
        dinnerName: dinner?.name ?? null, dinnerPrice, dayTotal,
      };
    });
    return { breakdown, grandTotal };
  };

  const { breakdown, grandTotal } = getBookingDetails();

  return (
    <BookingContext.Provider value={{
      citizenship, setCitizenship,
      startDate,   setStartDate,
      numDays,     setNumDays,
      destination, setDestination,
      boardType,   setBoardType,
      dailySelections, updateDaySelection,
      validateStep1,
      breakdown, grandTotal,
    }}>
      {children}
    </BookingContext.Provider>
  );
};
