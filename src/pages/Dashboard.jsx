// Define the Dashboard component and receive reservation data and navigation.
function Dashboard({ reservations, setPage }) {
  // Render the dashboard summary and booking action.
  return (
    <div>
      {/* Display the dashboard heading. */}
      <h2>Dashboard</h2>

      {/* Display a welcome message for the application. */}
      <p>
        Welcome to the Restaurant Reservation System.
      </p>

      {/* Calculate and display the total number of reservations. */}
      <h3>Total Reservations: {reservations.length}</h3>

      {/* Navigate to the booking form when clicked. */}
      <button onClick={() => setPage('Booking')}>
        Make a Booking
      </button>
    </div>
  )
}

// Export Dashboard as the default component.
export default Dashboard
