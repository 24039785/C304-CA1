// Import the React state hook for status-filter state.
import { useState } from 'react'

// Define the status options shown in the filter tabs.
const STATUSES = ['All', 'Pending', 'Confirmed', 'Cancelled']

// Define the reservation list component and accept its callback props.
function Reservations({
  reservations,
  onEdit,
  onCancel,
  onUpdateStatus
}) {
  // Track the currently selected status filter.
  const [statusFilter, setStatusFilter] = useState('All')

  // Count reservations for a tab; "All" counts every reservation.
  function countFor(status) {
    if (status === 'All') return reservations.length
    return reservations.filter((r) => r.status === status).length
  }

  // Filter reservations by the active status before rendering.
  const visibleReservations = reservations.filter(
    (r) => statusFilter === 'All' || r.status === statusFilter
  )

  // Render the filter tabs and filtered reservation list.
  return (
    <div>
      {/* Display the reservations page heading. */}
      <h2>Reservations</h2>

      {/* Render one filter tab for every supported status. */}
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

      {/* Show an empty message or the matching reservation list. */}
      {visibleReservations.length === 0 ? (
        <p>No {statusFilter.toLowerCase()} reservations.</p>
      ) : (
        <ul>
          {/* Render a list item for each visible reservation. */}
          {visibleReservations.map((reservation) => (
            <li key={reservation.id}>
              {/* Display the customer name and booking details. */}
              <strong>{reservation.name}</strong>
              {' - '}
              {reservation.date} at {reservation.time}
              {' - '}
              {reservation.guests} guest(s)
              {' - '}
              {/* Display a color-coded status badge. */}
              <span className={`badge ${reservation.status.toLowerCase()}`}>
                {reservation.status}
              </span>

              {/* Show contact details and special requests when provided. */}
              {(reservation.phone || reservation.notes) && (
                <div className="reservation-extra">
                  {reservation.phone && <div>Phone: {reservation.phone}</div>}
                  {reservation.notes && <div>Requests: {reservation.notes}</div>}
                </div>
              )}

              {/* Render the actions available for this reservation. */}
              <div>
                {/* Open the selected reservation in edit mode. */}
                <button
                  onClick={() => onEdit(reservation)}
                  disabled={reservation.status === 'Cancelled'}
                >
                  Edit
                </button>

                {/* Cancel the reservation unless it is already cancelled. */}
                <button
                  onClick={() => onCancel(reservation.id)}
                  disabled={reservation.status === 'Cancelled'}
                >
                  Cancel Reservation
                </button>

                {/* Allow a status to be changed from a dropdown. */}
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

// Export Reservations as the default component.
export default Reservations
