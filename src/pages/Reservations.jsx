import { useState } from 'react'

const STATUSES = ['All', 'Pending', 'Confirmed', 'Cancelled']

function Reservations({ reservations }) {
  const [statusFilter, setStatusFilter] = useState('All')

  // Number shown in brackets on each tab
  function countFor(status) {
    if (status === 'All') return reservations.length
    return reservations.filter((r) => r.status === status).length
  }

  // The list that actually gets displayed
  const visibleReservations = reservations.filter(
    (r) => statusFilter === 'All' || r.status === statusFilter
  )

  return (
    <div>
      <h2>Reservations</h2>

      <div className="tabs">
        {STATUSES.map((status) => (
          <button
            key={status}
            className={statusFilter === status ? 'tab active' : 'tab'}
            onClick={() => setStatusFilter(status)}
          >
            {status} ({countFor(status)})
          </button>
        ))}
      </div>

      {visibleReservations.length === 0 ? (
        <p>No {statusFilter.toLowerCase()} reservations.</p>
      ) : (
        <ul>
          {visibleReservations.map((reservation) => (
            <li key={reservation.id}>
              <strong>{reservation.name}</strong>
              {' - '}
              {reservation.date} at {reservation.time}
              {' - '}
              {reservation.guests} guest(s)
              {' - '}
              <span className={`badge ${reservation.status.toLowerCase()}`}>
                {reservation.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Reservations