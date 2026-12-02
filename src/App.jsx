import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Booking from './pages/Booking'
import Reservations from './pages/Reservations'

function App() {
  const [page, setPage] = useState('Dashboard')
  const [reservations, setReservations] = useState([])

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
