// Define the Dashboard component and receive reservation data and navigation.
function Dashboard({ reservations, setPage }) {
  // Get today's date (YYYY-MM-DD) and the current time (HH:MM) in local time.
  const now = new Date()
  const today = now.toLocaleDateString('en-CA')
  const currentTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })


  // Keep the next five bookings that have not been cancelled and are still ahead of us.
  const upcomingReservations = reservations
    .filter((r) => r.status !== 'Cancelled')
    .filter((r) => `${r.date} ${r.time}` >= `${today} ${currentTime}`)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 5)
  // Render the dashboard summary, upcoming list, and quick actions.
  return (
    <div>
      {/* Display the dashboard heading. */}
      <h2>Dashboard</h2>

      {/* Display a welcome message for the application. */}
      <p>
        Welcome to the Restaurant Reservation System.
      </p>

      {/* List the next upcoming bookings, or show an empty message. */}
      <h3>Upcoming Bookings</h3>
      {upcomingReservations.length === 0 ? (
        <p className="upcoming-empty">No upcoming bookings.</p>
      ) : (
        <ul className="upcoming-list">
          {upcomingReservations.map((reservation) => (
            <li key={reservation.id}>
              {/* Show who is booked and when. */}
              <div>
                <strong>{reservation.name}</strong>
                <div className="upcoming-details">
                  {reservation.date === today ? 'Today' : reservation.date} at {reservation.time} · {reservation.guests} guest(s)
                </div>
              </div>
              {/* Show the booking status as a colour-coded badge. */}
              <span className={`badge ${reservation.status.toLowerCase()}`}>
                {reservation.status}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Provide quick actions to the other pages. */}
      <div className="quick-actions">
        <button onClick={() => setPage('Booking')}>
          Make a Booking
        </button>
        <button onClick={() => setPage('Reservations')}>
          View All Reservations
        </button>
      </div>
    </div>
  )
}

// Export Dashboard as the default component.
export default Dashboard
