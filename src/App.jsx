import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Booking from './pages/Booking'
import Reservations from './pages/Reservations'

function App() {
  const [page, setPage] = useState('Dashboard')
  const [reservations, setReservations] = useState([
    { id: 1, name: 'Tan Wei Ming', date: '2026-12-04', time: '12:30', guests: 4, status: 'Confirmed' },
    { id: 2, name: 'Sarah Lim', date: '2026-12-05', time: '19:00', guests: 2, status: 'Pending' },
    { id: 3, name: 'Ahmad Rizal', date: '2026-12-06', time: '18:30', guests: 6, status: 'Pending' },
    { id: 4, name: 'Priya Nair', date: '2026-12-07', time: '20:00', guests: 3, status: 'Cancelled' },
  ])


  function addReservation(newReservation) {
    setReservations([...reservations, newReservation])
    setPage('Reservations')
  }

  return (
    <div>
      <h1>Restaurant Reservation System</h1>

      <Navbar page={page} setPage={setPage} />

      {page === 'Dashboard' && (
        <Dashboard
          reservations={reservations}
          setPage={setPage}
        />
      )}

      {page === 'Booking' && (
        <Booking onAddReservation={addReservation} />
      )}

      {page === 'Reservations' && (
        <Reservations reservations={reservations} />
      )}
    </div>
  )
}

export default App
