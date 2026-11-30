# EventHive

Event & ticket booking backend: Node.js 22, Express 5, TypeScript (strict), raw SQL on PostgreSQL via `pg` (no ORM), JWT auth, bcrypt, Zod validation.

- **Live URL:** https://eventhive-one.vercel.app/
- **GitHub:** https://github.com/soumicshahriar/eventhive-backend
- **Interview video:** https://drive.google.com/... _(replace)_

## Architecture

Feature-based modules, each layered `route → controller → service → repository`. Only repositories run SQL; every query is parameterized (`$1, $2`).

```
src/
  app.ts, server.ts
  config/        env.ts, db.ts (Pool + withTransaction)
  middleware/    auth, validate (Zod), error (centralized handler)
  types/         express.d.ts (adds req.user)
  utils/         AppError, response helper, pg error helpers
  modules/       auth/  event/  booking/
schema.sql       tables + CHECK / UNIQUE / NOT NULL / FK constraints
```

Seat-changing operations (book, cancel, update seats, delete) run in a transaction and lock the event row with `SELECT ... FOR UPDATE`, so concurrent requests cannot oversell.

## Setup

```bash
npm install
cp .env.example .env        # fill in DATABASE_URL and JWT_SECRET
npm run db:init             # applies schema.sql (or: psql "$DATABASE_URL" -f schema.sql)
npm run dev                 # http://localhost:3000
```

Scripts: `npm run build`, `npm start`, `npm run typecheck`, `npm run smoke` (end-to-end checks against a running server).

### Environment variables (`.env.example`)

```
PORT=3000
DATABASE_URL=postgresql://user:password@host:5432/eventhive?sslmode=require
JWT_SECRET=change-this-to-a-long-random-string
JWT_EXPIRES_IN=7d
```

### Deploy (Render + Neon)

1. Create a Neon (or Supabase/Aiven) database, run `schema.sql` on it, copy the connection string.
2. Create a Render Web Service from the GitHub repo.
   - Build command: `npm install --include=dev && npm run build`
   - Start command: `npm start`
   - Environment: `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`
3. Open `https://<your-app>.onrender.com/health` to confirm it is up.

## API

Base path `/api/v1`. Protected endpoints take `Authorization: Bearer <token>` (or just `Authorization: <token>`).
Success: `{ "success": true, "message": "...", "data": ... }`. Error: `{ "success": false, "message": "...", "errors": [{ "field", "message" }] }`.

| #   | Method & path                | Access             | Success | Errors                  |
| --- | ---------------------------- | ------------------ | ------- | ----------------------- |
| 1   | `POST /auth/signup`          | Public             | 201     | 400, 409                |
| 2   | `POST /auth/login`           | Public             | 200     | 400, 401                |
| 3   | `POST /events`               | Organizer          | 201     | 400, 401, 403           |
| 4   | `GET /events?search=`        | Public             | 200     | -                       |
| 5   | `GET /events/:id`            | Public             | 200     | 400, 404                |
| 6   | `PATCH /events/:id`          | Owner organizer    | 200     | 400, 401, 403, 404      |
| 7   | `DELETE /events/:id`         | Owner organizer    | 200     | 400, 401, 403, 404      |
| 8   | `POST /bookings`             | Any logged-in user | 201     | 400, 401, 403, 404      |
| 9   | `GET /bookings`              | Any logged-in user | 200     | 401                     |
| 10  | `PATCH /bookings/:id/cancel` | Booking owner      | 200     | 400, 401, 403, 404, 409 |

Request bodies:

```jsonc
// POST /auth/signup  (role optional: attendee | organizer, default attendee)
{ "name": "Sarah Connor", "email": "sarah@eventhive.com", "password": "securePassword123", "role": "organizer" }
// POST /auth/login
{ "email": "sarah@eventhive.com", "password": "securePassword123" }
// POST /events
{ "title": "...", "description": "...", "category": "tech", "date": "2026-12-10T10:00:00.000Z", "location": "Dhaka Tech Hub", "total_seats": 50, "price": 1500.00 }
// PATCH /events/:id  (any subset, at least one)
{ "title": "TypeScript Masterclass", "total_seats": 60 }
// POST /bookings
{ "event_id": 1, "tickets_booked": 2 }
```

Business rules implemented: `available_seats = total_seats - confirmed tickets sold` on seat updates (400 if negative); events with confirmed bookings cannot be deleted (400); organizers cannot book their own events (403); booking/cancelling an event whose date has passed is rejected (400); cancelling twice returns 409; `total_price` is computed server-side.

## Interview video

_(add link)_ — topics chosen: _(pick any 2 from the assignment list)_
