# 🏨 The Royal Meridian | Hotel Management System

A responsive hotel room reservation frontend built using HTML, CSS, JavaScript and Tailwind CSS. This educational demo simulates a guest booking workflow; it is not a real hotel service.


## Screenshots

### Homepage

![The Royal Meridian homepage](screenshots/homepage.webp)

### Guest experience

![Room catalog and search filters](screenshots/room-catalog.webp)

| Registration | Booking summary |
| --- | --- |
| ![Account registration](screenshots/registration.webp) | ![Booking confirmation form](screenshots/booking-form.webp) |

| Booking details | Guest profile and statistics |
| --- | --- |
| ![Confirmed reservation details](screenshots/booking-details.webp) | ![Guest profile with contact details masked](screenshots/guest-profile.webp) |

All reservations and prices shown are demonstration data. No real payments are processed.

## Features

- Guest registration, login and logout using browser-local data
- Six sample room categories with amenities, capacity and nightly rates
- Check-in/check-out date validation and guest-capacity filtering
- Booking summary, automatic night count and total price calculation (USD)
- Simulated booking confirmation, history and booking details
- Cancellation confirmation with a 24-hour cutoff
- Guest profile and booking statistics

## Run locally

From the project directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000 from the project directory, or use VS Code Live Server. Internet access is needed for Tailwind CDN and remote room images. Register using invented guest details and a throwaway password, then choose a room, dates and guest count to make a demo booking.

## Project structure

```text
index.html   # Layout and modals
style.css    # Custom animations and hover effects
script.js    # Room, account and booking logic
```

## Limitations

This project uses localStorage, not a backend or database. Passwords are stored in plaintext and browser-local sessions are not secure. There is no real payment, refund, shared room inventory, or staff/admin management. Room availability is illustrative rather than checked against existing bookings. Payment fields are disabled to avoid collecting card details. Do not enter real personal information or credentials. Remote images are sourced from Unsplash URLs in the original code; their individual provenance has not been verified.

## Review changes

The reviewed local version removes an unnecessary Cloudflare challenge script, adds direct booking validation, enforces the cancellation cutoff and confirmation, excludes cancelled reservations from spending totals, disables demo payment inputs, and escapes user-provided profile values in HTML. Original room catalog and UI preserved apart from these small corrections. JavaScript syntax checked; ten isolated logic checks passed with a mocked DOM and localStorage. Full browser rendering and visual testing remain pending.

## Upload status

All source files are uploaded and the reviewed JavaScript matches the prepared local version. Interactive browser testing remains pending.
