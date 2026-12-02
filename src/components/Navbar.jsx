function Navbar({ page, setPage }) {
  return (
    <nav>
      <button onClick={() => setPage('Dashboard')}>
        Dashboard
      </button>

      <button onClick={() => setPage('Booking')}>
        Make a Booking
      </button>

      <button onClick={() => setPage('Reservations')}>
        Reservations
      </button>
    </nav>
  )
}

export default Navbar
