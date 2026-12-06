# Little Lemon

A responsive web app for **Little Lemon**, a family-owned Mediterranean restaurant in Chicago. Visitors can browse the weekly specials and reserve a table online.

Built for the Meta Front-End Developer capstone with **React**, **React Router**, **Vite** and **Vitest** with **React Testing Library**.

---

## Features

### Homepage (`/`)
- **Navigation bar** with the logo and links to Home, About, Menu, Reservations, Order Online and Login. On mobile it collapses into an accessible hamburger menu that closes with the Escape key or when you navigate.
- **Hero section** with the restaurant name, location, description, image and a "Reserve a Table" button.
- **Weekly Specials** cards, each with an image, name, price, description and an "Order a delivery" link, plus an "Online Menu" button.
- **Testimonials** with each customer's rating, photo, name and review.
- **About section** telling the story of the owners, Mario and Adrian.
- **Footer** with the logo, navigation, contact details and social links.

### Booking page (`/booking`)
- A reservation form with date, time, number of guests (1–10) and occasion (Birthday or Anniversary).
- Available times are fetched from the booking API when you pick a date.
- Real-time validation with inline error messages. The submit button stays disabled until the form is valid.
- The booking is sent to the API. If it succeeds, it is saved to `localStorage` and you go to the confirmation page.

### Confirmation page (`/confirmed`)
- Shows the reservation details and a link back to the homepage.
- If you refresh the page, the details are read back from `localStorage`.

### Cross-cutting features
- **Responsive**, mobile-first layout with breakpoints at 768px (tablet) and 1024px (desktop).
- **Accessible**: semantic landmarks, a skip link, labelled inputs, `aria-invalid`/`aria-describedby` on form errors, live regions for loading states, alt text, visible focus styles and support for reduced motion.
- **Client-side routing** with React Router, including a 404 page and scrolling to `/#about`.
- **SEO and social sharing**: a meta description, Open Graph and Twitter tags, and a title for each page.

### Edge cases handled
| Situation | Behaviour |
| --- | --- |
| Date in the past, invalid, or more than 90 days ahead | Inline error; the date picker's `min`/`max` are also set |
| No tables free on the chosen date | "No tables are available on this date…" and the time field is disabled |
| Booking for today | Times that have already passed are hidden |
| Time already booked on this device | Removed from the list |
| Guests outside 1–10, decimal or empty | A specific message for each case |
| Date changed after a time was chosen | The time is cleared, because the old time may no longer be offered |
| Two date changes in quick succession | The slower, outdated response is ignored |
| Times fail to load / submission fails | A friendly error is shown and the form keeps what you entered |
| `localStorage` unavailable or corrupted | Errors are caught; booking still works |
| `/confirmed` opened with no booking | "No reservation found" with a link to book |
| Unknown URL | 404 page |

---

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or newer (developed with Node 24)
- npm (comes with Node)

### Setup
```bash
git clone <your-repo-url> little-lemon
cd little-lemon
npm install
```

### Scripts
| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server at http://localhost:5173 |
| `npm test` | Runs the unit tests once |
| `npm run test:watch` | Runs the tests in watch mode |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

---

## Project structure

```
little-lemon/
├── index.html              # HTML shell with SEO and Open Graph meta tags
├── public/images/          # Logo, food and people images (SVG placeholders)
├── src/
│   ├── main.jsx            # Entry point: mounts <App> inside <BrowserRouter>
│   ├── App.jsx             # Route table
│   ├── api/
│   │   └── bookingApi.js   # fetchAPI / submitAPI (capstone mock API) + async wrappers
│   ├── components/         # Reusable UI: Header, Footer, Hero, Specials, BookingForm…
│   ├── pages/              # One component per route
│   ├── reducers/
│   │   └── timesReducer.js # initializeTimes / updateTimes for available times
│   ├── utils/
│   │   ├── date.js         # Local-time date parsing and formatting
│   │   ├── validation.js   # Pure booking-form validators
│   │   └── storage.js      # Safe localStorage persistence
│   ├── hooks/              # useDocumentTitle
│   ├── data/               # Specials, testimonials and nav links
│   ├── styles/             # Global tokens + one stylesheet per component
│   └── __tests__/          # Unit and integration tests
└── vite.config.js          # Vite + Vitest configuration
```

### How booking works
1. `BookingPage` owns the data. It uses `useReducer(updateTimes, undefined, initializeTimes)` to track the available times and whether they are loading, loaded or failed.
2. When the date changes, `BookingForm` calls `onDateChange`. The page then calls `getAvailableTimes(date)` and dispatches `FETCH_START`, followed by `FETCH_SUCCESS` or `FETCH_ERROR`.
3. `BookingForm` validates on every change using `utils/validation.js`.
4. On submit, the page calls `submitBooking`, saves the booking with `saveBooking`, and navigates to `/confirmed` with the booking in the router state.

### About the API
The capstone's `fetchAPI(date)` and `submitAPI(formData)` are included locally in `src/api/bookingApi.js` instead of being loaded as a remote script. This keeps the app working offline, makes the API easy to mock in tests and avoids running third-party code. To use a real backend, replace the bodies of `getAvailableTimes` and `submitBooking`; nothing else needs to change.

---

## Testing

```bash
npm test
```

There are 61 tests across 7 files:

| File | Covers |
| --- | --- |
| `validation.test.js` | Every validator, including boundaries and invalid input |
| `timesReducer.test.js` | `initializeTimes` and each `updateTimes` action |
| `bookingApi.test.js` | `fetchAPI` output and determinism, filtering of past and booked times, submission errors |
| `storage.test.js` | Saving and reading bookings, corrupted data, storage failure |
| `BookingForm.test.jsx` | Labels, disabled submit, inline errors, ARIA attributes, empty, loading and error states |
| `BookingFlow.test.jsx` | The whole flow from booking to confirmation, failed submission, failed time loading, missing booking |
| `HomePage.test.jsx` | Homepage sections, alt text, landmarks, hamburger menu, routing, 404 |

---

## Design

The colours and fonts follow the Little Lemon style guide:

| Token | Value |
| --- | --- |
| Primary green | `#495E57` |
| Primary yellow | `#F4CE14` |
| Secondary salmon | `#EE9972` |
| Secondary peach | `#FBDABB` |
| Highlight light / dark | `#EDEFEE` / `#333333` |
| Fonts | Markazi Text (display), Karla (body) |

The images in `public/images/` are simple SVG placeholders. To use the course photos, put them in that folder and update the paths in `src/data/specials.js`, `src/data/testimonials.js`, `Hero.jsx` and `About.jsx`.
