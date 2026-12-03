// Import the React state hook for controlled form fields.
import { useState } from 'react'

// Define the booking form component and accept create/edit callbacks.
function Booking({
  reservation,
  onAddReservation,
  onUpdateReservation,
  onCancelEdit
}) {
  // Initialize name state from the edited reservation or an empty value.
  const [name, setName] = useState(reservation ? reservation.name : '')
  // Initialize date state from the edited reservation or an empty value.
  const [date, setDate] = useState(reservation ? reservation.date : '')
  // Initialize time state from the edited reservation or an empty value.
  const [time, setTime] = useState(reservation ? reservation.time : '')
  // Initialize guest count state from the edited reservation or an empty value.
  const [guests, setGuests] = useState(reservation ? reservation.guests : '')
  // Calculate today's date in ISO-compatible local format for the date minimum.
  const today = new Date().toLocaleDateString('en-CA');
  // Validate and submit a new or updated reservation.
  function handleSubmit(event) {
    // Prevent the browser from refreshing the page on form submission.
    event.preventDefault()

    // Require a name, date, time, and guest count.
    if (!name.trim() || !date || !time || !guests) {
      alert('Please fill in all fields.')
      return
    }

    // Reject a guest count below one.
    if (Number(guests) < 1) {
      alert('Number of guests must be at least 1.')
      return
    }

    // Build the reservation object from the controlled form values.
    const bookingData = {
      id: reservation ? reservation.id : Date.now(),
      name: name.trim(),
      date: date,
      time: time,
      guests: Number(guests),
      status: reservation ? reservation.status : 'Pending'
    }

    // Decide whether to update an existing reservation or add a new one.
    if (reservation) {
      onUpdateReservation(bookingData)
      alert('Reservation updated successfully.')
    } else {
      onAddReservation(bookingData)
      alert('Reservation created successfully.')
    }
  }

  // Render the create or edit booking form.
  return (
    <div>
      {/* Change the heading based on create or edit mode. */}
      <h2>{reservation ? 'Edit Reservation' : 'Make a Booking'}</h2>

      {/* Submit the form through the handleSubmit function. */}
      <form onSubmit={handleSubmit}>
        {/* Label and collect the customer's name. */}
        <label>Customer Name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        {/* Label and collect a date that cannot be before today. */}
        <label>Date</label>
        <input
          type="date"
          min={today}
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        {/* Label and collect the reservation time. */}
        <label>Time</label>
        <input
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
        />

        {/* Label and collect a positive guest count. */}
        <label>Number of Guests</label>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
        />

        {/* Submit the form using either create or edit button text. */}
        <button type="submit">
          {reservation ? 'Save Changes' : 'Submit Booking'}
        </button>

        {/* Provide a cancel button only when editing. */}
        {reservation && (
          <button type="button" onClick={onCancelEdit}>
            Cancel Editing
          </button>
        )}
      </form>
    </div>
  )
}

// Export Booking as the default component.
export default Booking

