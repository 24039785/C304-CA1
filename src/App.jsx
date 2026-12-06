// Import the React state hook for managing component data.
import { useState } from 'react'
// Import the navigation bar component.
import Navbar from './components/Navbar'
// Import the dashboard page component.
import Dashboard from './pages/Dashboard'
// Import the booking form page component.
import Booking from './pages/Booking'
// Import the reservation list page component.
import Reservations from './pages/Reservations'

// Build a YYYY-MM-DD date a number of days from today so the sample data never goes out of date.
function dateFromToday(offset) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toLocaleDateString('en-CA')
}

// Define the top-level application component.
function App() {
  // Track which page is currently visible.
  const [page, setPage] = useState('Dashboard')

  // Store the initial reservation records in application state.
  const [reservations, setReservations] = useState([
    { id: 1, name: 'Tan Wei Ming', date: dateFromToday(0), time: '21:00', guests: 4, status: 'Confirmed', phone: '+65 9123 4567', notes: 'Birthday cake will be brought by the guest.' },
    { id: 2, name: 'Sarah Lim', date: dateFromToday(0), time: '19:30', guests: 2, status: 'Pending', phone: '+65 8234 5678', notes: 'Quiet table if possible.' },
    { id: 3, name: 'Ahmad Rizal', date: dateFromToday(1), time: '18:30', guests: 6, status: 'Pending', phone: '+65 9345 6789', notes: 'Two guests need a high chair.' },
    { id: 4, name: 'Priya Nair', date: dateFromToday(2), time: '20:00', guests: 3, status: 'Cancelled', phone: '+65 8456 7890', notes: '' },
    { id: 5, name: 'David Koh', date: dateFromToday(3), time: '12:30', guests: 5, status: 'Confirmed', phone: '+65 9567 8901', notes: 'Nut allergy for one guest.' },
    { id: 6, name: 'Nurul Aini', date: dateFromToday(-1), time: '19:00', guests: 2, status: 'Confirmed', phone: '+65 8678 9012', notes: '' },
  ])

  // Track the reservation selected for editing, or null in create mode.
  const [editingReservation, setEditingReservation] = useState(null)

  // Add a new reservation and switch to the reservation list.
  function addReservation(newReservation) {
    setReservations([...reservations, newReservation])
    setPage('Reservations')
  }

  // Replace an existing reservation with the submitted updated data.
  function updateReservation(updatedReservation) {
    setReservations(
      reservations.map((reservation) =>
        reservation.id === updatedReservation.id
          ? updatedReservation
          : reservation
      )
    )

    setEditingReservation(null)
    setPage('Reservations')
  }

  // Select a reservation and open the booking form in edit mode.
  function editReservation(reservation) {
    setEditingReservation(reservation)
    setPage('Booking')
  }

  // Mark one reservation as cancelled without removing it.
  function cancelReservation(id) {
    setReservations(
      reservations.map((reservation) =>
        reservation.id === id
          ? { ...reservation, status: 'Cancelled' }
          : reservation
      )
    )
  }

  // Update the selected reservation to a new status.
  function updateStatus(id, newStatus) {
    setReservations(
      reservations.map((reservation) =>
        reservation.id === id
          ? { ...reservation, status: newStatus }
          : reservation
      )
    )
  }

  // Exit edit mode and return to the reservation list.
  function cancelEditing() {
    setEditingReservation(null)
    setPage('Reservations')
  }

  // Navigate to a page while clearing any active edit state.
  function navigateTo(newPage) {
    setEditingReservation(null)
    setPage(newPage)
  }

  // Render the application layout and the active page.
  return (
    <div>
      {/* Display the system title. */}
      <h1>Restaurant Reservation System</h1>

      {/* Render navigation and pass the page navigation handler. */}
      <Navbar page={page} setPage={navigateTo} />

      {/* Render the dashboard only while the Dashboard page is active. */}
      {page === 'Dashboard' && (
        <Dashboard
          reservations={reservations}
          setPage={setPage}
        />
      )}

      {/* Render the booking form for creating or editing reservations. */}
      {page === 'Booking' && (
        <Booking
          reservation={editingReservation}
          onAddReservation={addReservation}
          onUpdateReservation={updateReservation}
          onCancelEdit={cancelEditing}
        />
      )}

      {/* Render the reservation list while the Reservations page is active. */}
      {page === 'Reservations' && (
        <Reservations
          reservations={reservations}
          onEdit={editReservation}
          onCancel={cancelReservation}
          onUpdateStatus={updateStatus}
        />
      )}
    </div>
  )
}

// Export App as the default component for use in main.jsx.
export default App
