function Reservations({ reservations }) {
  return (
    <div>
      <h2>Reservations</h2>

      {reservations.length === 0 ? (
        <p>No reservations yet.</p>
      ) : (
        <ul>
          {reservations.map((reservation) => (
            <li key={reservation.id}>
              <strong>{reservation.name}</strong>
              {' - '}
              {reservation.date} at {reservation.time}
              {' - '}
              {reservation.guests} guest(s)
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Reservations