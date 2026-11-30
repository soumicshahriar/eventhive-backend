# EventHive — Event & Ticket Booking API

A RESTful backend for managing events, user authentication, ticket bookings, and seat availability. Built with Node.js, Express, TypeScript, and PostgreSQL, with transaction-safe booking operations to prevent ticket overselling.

<p align="center">
  <a href="https://eventhive-one.vercel.app/">Live API</a> ·
  <a href="https://github.com/soumicshahriar/eventhive-backend">GitHub Repository</a> ·
  <a href="INTERVIEW_VIDEO_URL">Interview Video</a>
</p>

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js 22 | JavaScript runtime |
| Express 5 | REST API framework |
| TypeScript | Strict type safety |
| PostgreSQL | Relational database |
| `pg` | Native PostgreSQL driver |
| JWT | Authentication |
| bcrypt | Password hashing |
| Zod | Request validation |

**Database:** PostgreSQL (Neon)  
**Deployment:** Vercel

## Key Features

- User registration and login with JWT authentication.
- Role-based access control for attendees and organizers.
- Event creation, listing, searching, updating, and deletion.
- Ticket booking and cancellation.
- Automatic ticket price calculation on the server.
- Real-time seat availability management.
- Transaction-safe booking operations.
- Prevention of concurrent ticket overselling.
- Centralized error handling and request validation.
- Ownership-based authorization for events and bookings.

## Architecture

EventHive follows a feature-based modular architecture with a layered request-handling approach.

**Request flow:**

`Route → Controller → Service → Repository → PostgreSQL`

Each layer has a specific responsibility:

| Layer | Responsibility |
|---|---|
| Route | Endpoint definitions and middleware |
| Controller | HTTP requests and responses |
| Service | Business logic and validation |
| Repository | Database queries and persistence |

Only repository files execute SQL queries. All database operations use parameterized queries to prevent SQL injection.

### Project Structure

```text
src/
├── app.ts
├── server.ts
│
├── config/
│   ├── env.ts
│   └── db.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
│
├── types/
│   └── express.d.ts
│
├── utils/
│   └── AppError.ts
│
└── modules/
    ├── auth/
    │   ├── auth.route.ts
    │   ├── auth.controller.ts
    │   ├── auth.service.ts
    │   └── auth.repository.ts
    │
    ├── event/
    │   ├── event.route.ts
    │   ├── event.controller.ts
    │   ├── event.service.ts
    │   └── event.repository.ts
    │
    └── booking/
        ├── booking.route.ts
        ├── booking.controller.ts
        ├── booking.service.ts
        └── booking.repository.ts
```

## Database Concurrency & Transaction Management

One of the most important challenges in an event booking system is preventing multiple users from booking the same remaining seats simultaneously.

EventHive handles this using PostgreSQL transactions and row-level locking with `SELECT ... FOR UPDATE`.

### Booking Flow

1. Start a database transaction.
2. Lock the corresponding event row using `SELECT ... FOR UPDATE`.
3. Check the event date and available seats.
4. Calculate the total booking price on the server.
5. Create the booking record.
6. Update seat availability.
7. Commit the transaction.

If any operation fails, the transaction is rolled back.

The same transaction and locking strategy is applied to seat-changing operations, including booking, cancellation, event seat updates, and event deletion.

This ensures that concurrent booking requests cannot oversell available tickets.

### Seat Availability Formula

```text
available_seats =
total_seats - confirmed_tickets_sold
```

When an organizer updates the total number of seats, the system checks that the new capacity is not lower than the number of confirmed tickets already sold.

## Business Rules

| Rule | Expected behavior |
|---|---|
| Event creation | Only organizers can create events |
| Event updates | Only the owning organizer can update events |
| Event deletion | Events with confirmed bookings cannot be deleted |
| Ticket booking | Users cannot book their own events |
| Seat availability | Bookings cannot exceed available seats |
| Event date | Past events cannot be booked or cancelled |
| Cancellation | Only the booking owner can cancel |
| Duplicate cancellation | Returns HTTP 409 |
| Price calculation | Calculated server-side |
| Seat updates | Cannot reduce capacity below confirmed tickets sold |

## Installation & Setup

### Prerequisites

- Node.js 22+
- PostgreSQL database
- npm

### 1. Clone the repository

```bash
git clone https://github.com/soumicshahriar/eventhive-backend.git

cd eventhive-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000

DATABASE_URL="postgresql://username:password@host:5432/database?sslmode=require"

JWT_SECRET="your_strong_random_secret"
JWT_EXPIRES_IN=7d
```

Never commit your actual `.env` file or database credentials.

### 4. Initialize the database

```bash
npm run db:init
```

Alternatively, execute the SQL schema manually:

```bash
psql "$DATABASE_URL" -f schema.sql
```

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript |
| `npm start` | Start production server |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run smoke` | Run end-to-end smoke tests |
| `npm run db:init` | Initialize database schema |

## Deployment

The application is deployed on Vercel, with Neon PostgreSQL as the database provider.

### Deployment Steps

1. Create a PostgreSQL database using [Neon](https://neon.tech/).
2. Execute `schema.sql` against the database.
3. Import the GitHub repository into [Vercel](https://vercel.com/).
4. Configure the following environment variables in Vercel:

```env
DATABASE_URL=your_neon_connection_string
JWT_SECRET=your_production_secret
JWT_EXPIRES_IN=7d
```

5. Ensure the Express application is configured with a Vercel-compatible entry point that exports the Express app.
6. Deploy the project and verify the health endpoint.

**Live API:** https://eventhive-one.vercel.app/

**Health check:** https://eventhive-one.vercel.app/health

Note: Vercel supports Express application detection. Confirm that the application entry point exports the Express instance before deployment. The local `npm start` command is not necessarily a Vercel deployment configuration requirement.

## API Documentation

**Base URL**

```text
https://eventhive-one.vercel.app/api/v1
```

### Authentication

Protected endpoints accept JWT tokens through the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The API also supports sending the token without the `Bearer` prefix.

### API Endpoints

| # | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | `/auth/signup` | Public |
| 2 | POST | `/auth/login` | Public |
| 3 | POST | `/events` | Organizer |
| 4 | GET | `/events?search=` | Public |
| 5 | GET | `/events/:id` | Public |
| 6 | PATCH | `/events/:id` | Owner organizer |
| 7 | DELETE | `/events/:id` | Owner organizer |
| 8 | POST | `/bookings` | Authenticated |
| 9 | GET | `/bookings` | Authenticated |
| 10 | PATCH | `/bookings/:id/cancel` | Booking owner |

### HTTP Status Codes

| Endpoint | Success | Possible errors |
|---|---:|---|
| POST `/auth/signup` | 201 | 400, 409 |
| POST `/auth/login` | 200 | 400, 401 |
| POST `/events` | 201 | 400, 401, 403 |
| GET `/events` | 200 | — |
| GET `/events/:id` | 200 | 400, 404 |
| PATCH `/events/:id` | 200 | 400, 401, 403, 404 |
| DELETE `/events/:id` | 200 | 400, 401, 403, 404 |
| POST `/bookings` | 201 | 400, 401, 403, 404 |
| GET `/bookings` | 200 | 401 |
| PATCH `/bookings/:id/cancel` | 200 | 400, 401, 403, 404, 409 |

## Request Examples

### 1. User Registration

`POST /api/v1/auth/signup`

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

The `role` field is optional. Its default value is `attendee`.

Supported roles:

- `attendee`
- `organizer`

### 2. User Login

`POST /api/v1/auth/login`

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

### 3. Create Event

`POST /api/v1/events`

Requires organizer authentication.

```json
{
  "title": "TypeScript Masterclass",
  "description": "An advanced TypeScript workshop.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500
}
```

### 4. Update Event

`PATCH /api/v1/events/:id`

Only the owning organizer can update an event.

```json
{
  "title": "Advanced TypeScript Masterclass",
  "total_seats": 60
}
```

At least one valid field must be provided.

### 5. Book Tickets

`POST /api/v1/bookings`

Requires authentication.

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The server calculates `total_price` using the event's ticket price and the requested ticket quantity.

## API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Invalid ticket quantity"
    }
  ]
}
```

## Testing

EventHive includes an end-to-end smoke test script.

Run the server and execute:

```bash
npm run smoke
```

TypeScript validation:

```bash
npm run typecheck
```

Production build:

```bash
npm run build
```

## Interview Discussion

The following two topics demonstrate the most important backend engineering decisions made during development.

### Topic 1: Layered Architecture & Database Design

**Discussion points:**

- Why feature-based modular architecture was selected.
- Separation of route, controller, service, and repository responsibilities.
- Why raw SQL with the native PostgreSQL `pg` driver was used instead of an ORM.
- Parameterized SQL queries and SQL injection prevention.
- Centralized error handling and strict TypeScript typing.

### Topic 2: Concurrency Control & Transaction Management

**Discussion points:**

- The ticket overselling problem in concurrent booking systems.
- How PostgreSQL transactions maintain data consistency.
- How `SELECT ... FOR UPDATE` locks an event row.
- How booking and cancellation operations maintain correct seat availability.
- How transaction rollback prevents partially completed operations.

### Interview Video

**Video link:** [Watch EventHive Interview](INTERVIEW_VIDEO_URL)

The video covers the architecture and database design of EventHive, followed by an explanation of transaction management and concurrency control.

---

## Project Links

- **Live API:** https://eventhive-one.vercel.app/
- **GitHub:** https://github.com/soumicshahriar/eventhive-backend
- **Interview Video:** Replace `INTERVIEW_VIDEO_URL` with your actual Google Drive share link.

---

**EventHive — Built with Node.js, Express, TypeScript & PostgreSQL.**
