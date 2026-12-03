// Define the navigation component and accept page state and navigation props.
function Navbar({ page, setPage }) {
  // Render a row of buttons for moving between application pages.
  return (
    <nav>
      {/* Navigate to the Dashboard page. */}
      <button onClick={() => setPage('Dashboard')}>
        Dashboard
      </button>

      {/* Navigate to the booking form. */}
      <button onClick={() => setPage('Booking')}>
        Make a Booking
      </button>

      {/* Navigate to the reservation list. */}
      <button onClick={() => setPage('Reservations')}>
        Reservations
      </button>
    </nav>
  )
}

// Export Navbar as the default component.
export default Navbar
