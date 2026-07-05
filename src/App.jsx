import { BookingProvider } from './context/BookingContext'
import InitialConfigForm from './components/InitialConfigForm'
import DailyConfigTable from './components/DailyConfigTable'
import BookingSummary from './components/BookingSummary'

function App() {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div>
              
              <p className="text-xl font-extrabold text-slate-800 leading-none">Hotel Booking</p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
          <InitialConfigForm />
          <DailyConfigTable />
          <BookingSummary />
        </main>

        <footer className="text-center text-xs text-slate-400 py-6 border-t border-slate-200">
          © 2026 Hotel Booking. All rights reserved.
        </footer>
      </div>
    </BookingProvider>
  )
}

export default App
