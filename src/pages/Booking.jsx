// Import the React state hook for controlled form fields.
import { useState } from 'react'

// Set the restaurant's bookable hours (change these to match opening hours).
const OPEN_HOUR = 10
const CLOSE_HOUR = 22

// Build every bookable time slot in 30-minute steps, e.g. '10:00', '10:30', ...
const ALL_SLOTS = []
for (let hour = OPEN_HOUR; hour <= CLOSE_HOUR; hour++) {
  const hh = String(hour).padStart(2, '0')
  ALL_SLOTS.push(`${hh}:00`)
  if (hour < CLOSE_HOUR) ALL_SLOTS.push(`${hh}:30`)
}

// Set the maximum length of the special requests note.
const MAX_NOTES_LENGTH = 200

// Accept an optional + followed by 8 to 15 digits (spaces and dashes are ignored).
function isValidPhone(value) {
  const cleaned = value.replace(/[\s-]/g, '')
  return /^\+?[0-9]{8,15}$/.test(cleaned)
}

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
  // Initialize phone state from the edited reservation or an empty value.
  const [phone, setPhone] = useState(reservation ? reservation.phone || '' : '')
  // Initialize special requests state from the edited reservation or an empty value.
  const [notes, setNotes] = useState(reservation ? reservation.notes || '' : '')
  // Store the phone error message shown under the phone field.
  const [phoneError, setPhoneError] = useState('')
  // Set how many hours of notice are required before a booking.
  const MIN_NOTICE_HOURS = 2
  // Calculate the earliest moment a new booking is allowed (now + 2 hours).
  const earliest = new Date(Date.now() + MIN_NOTICE_HOURS * 60 * 60 * 1000)
  // Get the earliest allowed date in local YYYY-MM-DD format for the date minimum.
  const minDate = earliest.toLocaleDateString('en-CA')
  // Get the earliest allowed time in HH:MM format, used when booking on the earliest date.
  const minTime = earliest.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })


  // Return only the time slots that are allowed for the given date.
  function getAvailableSlots(dateStr) {
    // Offer nothing until a date is chosen.
    if (!dateStr) return []

    // Remove past dates, and on the earliest date remove slots before now + 2 hours.
    let slots = []
    if (dateStr > minDate) slots = ALL_SLOTS
    else if (dateStr === minDate) slots = ALL_SLOTS.filter((slot) => slot >= minTime)

    // When editing, keep the reservation's original time if its date is unchanged.
    if (reservation && dateStr === reservation.date && !slots.includes(reservation.time)) {
      slots = [...slots, reservation.time].sort()
    }

    return slots
  }

  // Calculate the slots for the currently selected date.
  const availableSlots = getAvailableSlots(date)

  // Update the date and clear the time if it is no longer an allowed slot.
  function handleDateChange(event) {
    const newDate = event.target.value
    setDate(newDate)
    if (!getAvailableSlots(newDate).includes(time)) setTime('')
  }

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

    // Require a phone number in a valid format and show the error under the field.
    if (!isValidPhone(phone)) {
      setPhoneError('Enter a valid phone number (8 to 15 digits, e.g. +65 9123 4567).')
      return
    }

    // Check whether this is a new booking or the date/time was changed while editing.
    const dateTimeChanged =
      !reservation || date !== reservation.date || time !== reservation.time

    // Re-check the notice rule at submit time, because typed dates can bypass the picker.
    if (dateTimeChanged) {
      // Combine the chosen date and time into one Date object.
      const chosen = new Date(`${date}T${time}`)
      // Recalculate the earliest allowed moment using the current time.
      const earliestNow = new Date(Date.now() + MIN_NOTICE_HOURS * 60 * 60 * 1000)

      // Reject any booking earlier than now + 2 hours (this also rejects past dates).
      if (chosen < earliestNow) {
        alert('Bookings must be made at least 2 hours in advance.')
        return
      }
    }

    // Build the reservation object from the controlled form values.
    const bookingData = {
      id: reservation ? reservation.id : Date.now(),
      name: name.trim(),
      date: date,
      time: time,
      guests: Number(guests),
      phone: phone.trim(),
      notes: notes.trim(),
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

        {/* Label and collect a date that cannot be before the earliest allowed date. */}
        <label>Date</label>
        <input
          type="date"
          min={minDate}
          value={date}
          onChange={handleDateChange}
        />

        {/* Label and choose a time from the allowed slots only. */}
        <label>
          Time<small className="field-hint">(Bookings must be made at least 2 hours in advance, between 10:00 and 22:00)</small>
        </label>
        <select
          className="time-select"
          value={time}
          disabled={!date}
          onChange={(event) => setTime(event.target.value)}
        >
          {/* Show a helpful placeholder depending on the current state. */}
          <option value="">
            {!date
              ? 'Select a date first'
              : availableSlots.length === 0
                ? 'No slots available on this date'
                : 'Select a time'}
          </option>

          {/* Render one option for each allowed slot. */}
          {availableSlots.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>


        {/* Label and collect a positive guest count. */}
        <label>Number of Guests</label>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
        />

        {/* Label and collect a contact phone number, with an inline error message. */}
        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="e.g. +65 9123 4567"
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value)
            setPhoneError('')
          }}
        />
        {phoneError && <p className="field-error">{phoneError}</p>}

        {/* Label and collect optional special requests, with a character counter. */}
        <label>Special Requests (optional)</label>
        <textarea
          className="notes-field"
          rows="3"
          maxLength={MAX_NOTES_LENGTH}
          placeholder="e.g. allergies, high chair, window seat"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
        <div className="char-count">{notes.length}/{MAX_NOTES_LENGTH}</div>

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