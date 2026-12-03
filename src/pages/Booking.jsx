import { useState } from 'react'

function Booking({
  reservation,
  onAddReservation,
  onUpdateReservation,
  onCancelEdit
}) {
  const [name, setName] = useState(reservation ? reservation.name : '')
  const [date, setDate] = useState(reservation ? reservation.date : '')
  const [time, setTime] = useState(reservation ? reservation.time : '')
  const [guests, setGuests] = useState(reservation ? reservation.guests : '')
  const today = new Date().toLocaleDateString('en-CA');
  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !date || !time || !guests) {
      alert('Please fill in all fields.')
      return
    }

    if (Number(guests) < 1) {
      alert('Number of guests must be at least 1.')
      return
    }

    const bookingData = {
      id: reservation ? reservation.id : Date.now(),
      name: name.trim(),
      date: date,
      time: time,
      guests: Number(guests),
      status: reservation ? reservation.status : 'Pending'
    }

    if (reservation) {
      onUpdateReservation(bookingData)
      alert('Reservation updated successfully.')
    } else {
      onAddReservation(bookingData)
      alert('Reservation created successfully.')
    }
  }

  return (
    <div>
      <h2>{reservation ? 'Edit Reservation' : 'Make a Booking'}</h2>

      <form onSubmit={handleSubmit}>
        <label>Customer Name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label>Date</label>
        <input
          type="date"
          min={today}
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        <label>Time</label>
        <input
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
        />

        <label>Number of Guests</label>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
        />

        <button type="submit">
          {reservation ? 'Save Changes' : 'Submit Booking'}
        </button>

        {reservation && (
          <button type="button" onClick={onCancelEdit}>
            Cancel Editing
          </button>
        )}
      </form>
    </div>
  )
}

export default Booking

