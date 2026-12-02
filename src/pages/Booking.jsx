import { useState } from 'react'

function Booking({ onAddReservation }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!name || !date || !time || !guests) {
      alert('Please fill in all fields.')
      return
    }

    const newReservation = {
      id: Date.now(),
      name: name,
      date: date,
      time: time,
      guests: Number(guests),
      status: 'Pending'
    }

    onAddReservation(newReservation)

    setName('')
    setDate('')
    setTime('')
    setGuests('')
  }

  return (
    <div>
      <h2>Make a Booking</h2>

      <form onSubmit={handleSubmit}>
        <label>Customer Name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label>Date</label>
        <input
          type="date"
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

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  )
}

export default Booking
