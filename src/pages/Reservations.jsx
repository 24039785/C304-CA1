import { useState } from 'react'

const STATUSES = ['All', 'Pending', 'Confirmed', 'Cancelled']

function Reservations({
  reservations,
  onEdit,
  onCancel,
  onUpdateStatus
}) {
  const [statusFilter, setStatusFilter] = useState('All')

  // Number shown
  function countFor(status) {
    if (status === 'All') return reservations.length
    return reservations.filter((r) => r.status === status).length
  }

  //List displayed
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

              <div>
                <button
                  onClick={() => onEdit(reservation)}
                  disabled={reservation.status === 'Cancelled'}
                >
                  Edit
                </button>

                <button
                  onClick={() => onCancel(reservation.id)}
                  disabled={reservation.status === 'Cancelled'}
                >
                  Cancel Reservation
                </button>

                <select
                  value={reservation.status}
                  onChange={(event) =>
                    onUpdateStatus(reservation.id, event.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Reservations
