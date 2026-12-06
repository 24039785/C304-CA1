# C304-CA1: Restaurant Reservation System

## Quick Start

npm install
npm run dev

Open http://localhost:5000. Full setup details are in "Running the Project" below.

A React and Vite restaurant reservation application for C304-CA1. It allows users to view reservations, create and edit bookings, cancel reservations, update statuses, and filter the reservation list.
- Github repository: https://github.com/24039785/C304-CA1

## Problem Statement

Small restaurants often take bookings through phone calls, messaging apps, and handwritten notes. This leads to:

- Missed or duplicated bookings
- No clear view of which bookings are confirmed, pending, or cancelled
- Bookings made for times that have already passed or leave no time to prepare
- Time wasted searching through messages to find one booking
- Missing customer contact information or dietary/seating requests

This project is a web application that lets restaurant staff record and manage reservations in one place.

## Target Users
- Restaurant staff or host (primary users): record bookings, confirm or cancel them, and check upcoming reservations and review sepcial requests
- Customers (planned for CA2): make and manage their own bookings once authentication is added

## User Needs
- Create a booking quickly, with only valid dates and times available
- See all reservations in one list and tell their status at a glance
- Edit a booking when a customer changes their plans
- Cancel a booking without losing its record
- Find the bookings that need attention, such as all Pending ones
- Validate phone numbers and recording down customer contact details/special requests

## Why a Web Application
- It works on any device with a browser, with nothing to install
- Bookings are kept in one shared place instead of separate chats and notebooks
- Booking rules, such as the 2-hour notice, are applied consistently
- It can grow into a full-stack application in CA2 with a database, login, and deployment

## Features

- Dashboard with summary cards for total reservations, today's bookings, pending approvals, and cancelled bookings
- Dashboard list of the next five upcoming bookings, with colour-coded status badges
- Dashboard quick actions to make a booking or view all reservations
- Create reservations with name, date, time, guest count, mobile number and special requests
- Choose the booking time from a dropdown of 30-minute slots between 10:00 and 22:00
- Bookings must be made at least 2 hours in advance, and past dates cannot be selected
- Edit existing reservations
- Cancel reservations (the record is kept with the status Cancelled)
- Change statuses: Pending, Confirmed, or Cancelled
- Filter reservations by status, with a live count on each tab
- Empty-state message when no reservation matches the selected status
- Display customer phone numbers and special requests on reservation cards when provided
- Colour-coded status badges
- Form validation and feedback messages
- Navigate between Dashboard, Booking, and Reservations pages

## Validation and Feedback
- Every field must be filled in except for special requests 
- At least one guest must be specified
- Phone number must contain 8 to 15 digits with an optional leading `+`
- Special requests are optional and limited to 200 characters
- The date cannot be in the past
- The time must be at least 2 hours from the current time
- The time dropdown is disabled until a date is chosen, and shows "No slots available on this date" when no slot is left
- A message is shown after a reservation is created or updated

## Page and Navigation Flow

The application has three pages. App.jsx stores the current page in state and renders the matching page. The navigation bar can open any page at any time.

Dashboard --(Make a Booking)--> Booking form (create mode) --(Submit)--> Reservations

Dashboard --(View All Reservations)--> Reservations

Reservations --(Edit)--> Booking form (edit mode) --(Save Changes)--> Reservations
                                                  --(Cancel Editing)--> Reservations

Reservations --(Cancel Reservation / change status / click a status tab)--> Reservations

## Tech Stack

- React 18
- React DOM
- Vite 5
- JavaScript / JSX
- CSS
- HTML

## Project Structure

```text
C304-CA1/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── style.css
    ├── components/
    │   └── Navbar.jsx
    └── pages/
        ├── Dashboard.jsx
        ├── Booking.jsx
        └── Reservations.jsx
```

## Component Tree
```text
App
├── Navbar            props: page, setPage
├── Dashboard         props: reservations, setPage
├── Booking           props: reservation, onAddReservation, onUpdateReservation, onCancelEdit
└── Reservations      props: reservations, onEdit, onCancel, onUpdateStatus
```

## Code Overview

### `index.html`

The HTML entry document loaded by Vite. It contains the page metadata, the `<div id="root"></div>` mounting point, and loads `/src/main.jsx` as a JavaScript module.

### `src/main.jsx`

Starts the React application:

- Imports React, React DOM, `App`, and the global stylesheet
- Finds the `root` element
- Creates a React root and renders `App`
- Wraps the application in `React.StrictMode`

### `src/App.jsx`

The top-level component and main source of application state.

- `page` determines which page is displayed
- `reservations` stores all reservation records
- `editingReservation` stores the reservation currently being edited
- `addReservation()` adds a booking and opens the Reservations page
- `updateReservation()` replaces an existing reservation
- `editReservation()` selects a booking and opens the form
- `cancelReservation()` changes its status to `Cancelled`
- `updateStatus()` changes it to another selected status
- `cancelEditing()` leaves edit mode and returns to the Reservations page
- `navigateTo()` changes pages and clears edit state
- `dateFromToday()` builds a date a number of days from today, so the sample reservations always stay current

Reservation data is held in React state only. Refreshing the page restores the initial sample data.

### `src/components/Navbar.jsx`

Renders navigation buttons for Dashboard, Make a Booking, and Reservations.

### `src/pages/Dashboard.jsx`

Displays a summary of the reservations and the next bookings.

- Receives `reservations` and `setPage` as props
- Summary cards show total reservations, today's bookings (cancelled ones excluded), pending approvals, and cancelled bookings. The counts are calculated with `.filter()` and the cards are rendered from a `stats` array with `.map()`
- `upcomingReservations` keeps bookings that are not cancelled and are still ahead of the current date and time, sorts them from earliest to latest, and shows the first five
- Each upcoming booking shows the customer name, date or "Today", time, guest count, and a colour-coded status badge
- An empty-state message ("No upcoming bookings.") is shown when there are none
- Buttons open the Booking page and the Reservations page

All values are calculated from the `reservations` prop on every render, so the dashboard updates automatically when a booking is created, edited, or cancelled.

### `src/pages/Booking.jsx`

Creates or edits a reservation. It stores controlled values for customer name, date, time, and guest count.

Time slots and availability:

- `OPEN_HOUR`, `CLOSE_HOUR`, and `ALL_SLOTS` define the bookable 30-minute slots from 10:00 to 22:00
- `MIN_NOTICE_HOURS` sets the required notice (2 hours)
- `MAX_NOTES_LENGTH` caps special requests at 200 characters with a live character counter
- `isValidPhone()` strips spaces and hyphens and verifies an optional `+` followed by 8 to 15 digits
- `earliest`, `minDate`, and `minTime` calculate the earliest moment a booking is allowed
- `getAvailableSlots()` returns only the slots allowed for the selected date
- `handleDateChange()` updates the date and clears the time if it is no longer an allowed slot
- The time dropdown is disabled until a date is chosen

On submission it:

1. Prevents the browser's normal form submission
2. Checks that every field is filled
3. Ensures that at least one guest is specified
4. Validates the phone number format and sets an inline error (`phoneError`) if invalid
5. Checks that a new or changed date and time is at least 2 hours from now
6. Builds a reservation object
7. Uses Date.now() for a new reservation ID
8. Uses Pending for new reservations and keeps the existing status when editing
9. Calls the add or update callback supplied by App

### `src/pages/Reservations.jsx`

Displays reservations and provides status filtering with `All`, `Pending`, `Confirmed`, and `Cancelled` tabs.

- `statusFilter` stores the selected tab
- `countFor()` calculates the number shown on each tab
- `visibleReservations` contains only the reservations that match the selected tab
- Displays each reservation's customer name, date, time, guest count, status badge, and (when present) phone number and special requests
- An empty-state message is shown when no reservation matches

It supports editing, cancelling, and changing the status of reservations. Cancelled reservations cannot be edited or cancelled again.

### `src/style.css`

Provides global body, navigation, button, form, textarea, character counter, inline validation error, tab, status badge, time dropdown, reservation detail, and dashboard card styles.

### `package.json`

Defines project scripts and dependencies:

- `npm run dev` — starts Vite
- `npm run build` — creates a build
- `npm run preview` — previews the build

### `vite.config.js`

Registers the React plugin and configures the development server to use port `5000`.

### `package-lock.json`

Records exact npm dependency versions and package resolution information.

### `.gitignore`

Prevents generated or local files from being committed.

## Mock Data

Reservation data is kept in React state and initialised in App.jsx with sample records:

{ id: 1, name: 'Tan Wei Ming', date: dateFromToday(0), time: '21:00', guests: 4, status: 'Confirmed', phone: '+65 9123 4567', notes: 'Birthday cake will be brought by the guest.' }

The sample records include Confirmed, Pending, and Cancelled bookings so that every status tab and badge can be demonstrated. New bookings use Date.now() as a temporary ID. The data resets when the page is refreshed. Sample dates are generated relative to today, so the Dashboard always has realistic upcoming and today's bookings.

## Planned Backend Data Entities (CA2)
## Reservation
- id — unique identifier (replaces Date.now())
- name — customer name, required
- date — booking date in YYYY-MM-DD format, cannot be in the past
- time — booking time in HH:MM format, one of the valid 30-minute slots
- guests — number of guests, minimum 1
- phone — customer contact number, required (8 to 15 digits with optional `+`)
- notes — optional special requests, maximum 200 characters
- status — Pending, Confirmed, or Cancelled
- createdAt, updatedAt — timestamps added by the backend

## User (planned with authentication)
- id — unique identifier
- name, email — email must be unique
- passwordHash — hashed password, never plain text
- role — staff or customer

## Rules the Backend Must Also Enforce
- A booking must be at least 2 hours from the current time
- The time must be one of the valid slots
- Phone number must match the valid format and notes must not exceed 200 characters
- Cancelled bookings cannot be edited

Frontend checks can be bypassed, so these rules will be validated again on the server.

## Planned API Endpoints (CA2)
- GET /api/reservations — list reservations, with optional filters such as ?status=Pending&date=2026-12-10. Returns an array of reservations.
- GET /api/reservations/:id — get one reservation. Returns one reservation.
- POST /api/reservations — create a reservation with status Pending. Body: { name, date, time, guests, phone, notes }. Returns 201 and the created reservation.
- PUT /api/reservations/:id — edit reservation details. Body: { name, date, time, guests, phone, notes }. Returns the updated reservation.
- PATCH /api/reservations/:id/status — confirm, cancel, or reset a status. Body: { status }. Returns the updated reservation.
- GET /api/slots?date=2026-12-10 — get the available time slots for a date, applying the 2-hour rule. Returns an array such as ["16:30", "17:00"].
- POST /api/auth/register (planned) — register a user. Body: { name, email, password }.
- POST /api/auth/login (planned) — log in. Body: { email, password }. Returns a token.

Cancelling is a status change (PATCH with status: "Cancelled"), so a cancelled booking stays on record.

## Teamwork Distribution and Individual Contribution

[Zheng Kai] (GitHub: Blaze)
Owns: project setup, reservation editing, cancelling and status management (App.jsx handlers and Reservations.jsx actions), documentation and styling

[Sean] (GitHub: tehpenggg)
Owns: status filter tabs with counts, booking date rule, time-slot dropdown and 2-hour notice validation (Booking.jsx), dashboard summary cards and upcoming bookings list (Dashboard.jsx)

## Improvement Notes
Booking time validation: the browser's date picker could be bypassed by typing a date, and a time input only warns on submit. The time input was replaced with a dropdown that lists only valid slots, and a second check was added on submit.
Contact details & special requests: added validated phone numbers (`isValidPhone`) with inline error feedback and a character-limited special requests field (`MAX_NOTES_LENGTH`) so staff can contact customers and prepare for dietary or seating needs. 

AI Use Acknowledgement

AI tools (Claude) were used to assist with the booking time-slot and 2-hour notice logic in Booking.jsx, generating mock data and style.css, and README drafting. 

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Booking form with time slots
![Booking form](screenshots/booking.png)

### Reservations with status filter
![Reservations](screenshots/reservations_list.png)

### Edit mode
![Edit mode](screenshots/edit.png)

## Running the Project

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development server

```bash
npm run dev
```

Open `http://localhost:5000`.

### Production build

```bash
npm run build
```

### Preview build

```bash
npm run preview
```

## Limitations

- Data is kept only in browser memory
- No database or API is connected
- No authentication or persistent storage is implemented
- Refreshing the page restores the initial sample data
- Opening hours (10:00 to 22:00), the 30-minute slot length, and the 200-character note limit are constants in Booking.jsx
