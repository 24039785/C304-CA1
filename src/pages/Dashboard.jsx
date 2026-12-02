function Dashboard({ reservations, setPage }) {
  return (
    <div>
      <h2>Dashboard</h2>

      <p>
        Welcome to the Restaurant Reservation System.
      </p>

      <h3>Total Reservations: {reservations.length}</h3>

      <button onClick={() => setPage('Booking')}>
        Make a Booking
      </button>
    </div>
  )
}

export default Dashboard
