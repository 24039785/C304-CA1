# C304-CA1: Restaurant Reservation System

A React and Vite restaurant reservation application for C304-CA1. It allows users to view reservations, create and edit bookings, cancel reservations, update statuses, and filter the reservation list.

## Problem Statement

Small restaurants often take bookings through phone calls, messaging apps, and handwritten notes. This leads to:

- Missed or duplicated bookings
- No clear view of which bookings are confirmed, pending, or cancelled
- Bookings made for times that have already passed or leave no time to prepare
- Time wasted searching through messages to find one booking

This project is a web application that lets restaurant staff record and manage reservations in one place.

## Target Users
- Restaurant staff or host (primary users): record bookings, confirm or cancel them, and check upcoming reservations
- Customers (planned for CA2): make and manage their own bookings once authentication is added

## Features

- Dashboard with the total number of reservations
- Create reservations with name, date, time, and guest count
- Edit existing reservations
- Cancel reservations
- Change statuses: `Pending`, `Confirmed`, or `Cancelled`
- Filter reservations by status
- Navigate between Dashboard, Booking, and Reservations pages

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
├── 测试.html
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
- `navigateTo()` changes pages and clears edit state

Reservation data is held in React state only. Refreshing the page restores the initial sample data.

### `src/components/Navbar.jsx`

Renders navigation buttons for Dashboard, Make a Booking, and Reservations.

### `src/pages/Dashboard.jsx`

Displays a welcome message, the total reservation count, and a button to open the booking form.

### `src/pages/Booking.jsx`

Creates or edits a reservation. It stores controlled values for customer name, date, time, and guest count.

On submission it:

1. Prevents the browser's normal form submission
2. Checks that every field is filled
3. Ensures that at least one guest is specified
4. Builds a reservation object
5. Uses `Date.now()` for a new reservation ID
6. Uses `Pending` for new reservations
7. Calls the add or update callback supplied by `App`

### `src/pages/Reservations.jsx`

Displays reservations and provides status filtering with `All`, `Pending`, `Confirmed`, and `Cancelled` tabs.

It supports editing, cancelling, and changing the status of reservations. Cancelled reservations cannot be edited or cancelled again.

### `src/style.css`

Provides global body, navigation, button, form, tab, and status badge styles.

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

### `测试.html`

A test HTML file included in the repository. It is not imported by the React application.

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
